const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const axios = require('axios');
const User = require('../models/User');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, mobile, password, confirmPassword, role, department, organization } = req.body;

    if (!name || !password) {
      return res.status(400).json({ success: false, message: 'Name and password are required.' });
    }
    if (!email && !mobile) {
      return res.status(400).json({ success: false, message: 'Email or mobile number is required.' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    // Check for existing email or mobile
    if (email) {
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) {
        return res.status(409).json({ success: false, message: 'Email is already registered.' });
      }
    }
    if (mobile) {
      const existing = await User.findOne({ mobile });
      if (existing) {
        return res.status(409).json({ success: false, message: 'Mobile number is already registered.' });
      }
    }

    const passwordHash = await User.hashPassword(password);
    const userRole = role === 'government' ? 'government' : 'citizen';

    const user = await User.create({
      name,
      email: email ? email.toLowerCase() : undefined,
      mobile: mobile || undefined,
      passwordHash,
      role: userRole,
      department: department || undefined,
      organization: organization || undefined,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Registration successful.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        department: user.department,
        organization: user.organization,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Registration failed. Please try again.' });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { identifier, password, role } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ success: false, message: 'Identifier and password are required.' });
    }

    // Find by email or mobile (do NOT filter by role — let DB role take precedence)
    const isEmail = identifier.includes('@');
    const query = isEmail
      ? { email: identifier.toLowerCase() }
      : { mobile: identifier };

    const user = await User.findOne(query);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: 'Account is deactivated.' });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        department: user.department,
        organization: user.organization,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Login failed. Please try again.' });
  }
};

// POST /api/auth/forgot-password
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required.' });
    }
    // Security: return same response whether user exists or not
    res.json({
      success: true,
      message: 'If an account with this email exists, a password reset link has been sent.',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Request failed.' });
  }
};

// GET /api/auth/profile
const getProfile = async (req, res) => {
  try {
    res.json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        mobile: req.user.mobile,
        role: req.user.role,
        department: req.user.department,
        organization: req.user.organization,
        createdAt: req.user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch profile.' });
  }
};

// Function to verify Google credential (ID Token) or access token
const verifyGoogleToken = async ({ credential, idToken, accessToken }) => {
  const token = credential || idToken;

  // 1. If ID Token (JWT) is provided
  if (token) {
    const googleClientId = process.env.GOOGLE_CLIENT_ID;

    // A. Attempt verification via google-auth-library
    try {
      const client = new OAuth2Client(googleClientId);
      const ticket = await client.verifyIdToken({
        idToken: token,
        ...(googleClientId && { audience: googleClientId }),
      });
      const payload = ticket.getPayload();
      if (payload && payload.email) {
        return {
          googleId: payload.sub,
          email: payload.email.toLowerCase(),
          name: payload.name || payload.given_name || payload.email.split('@')[0],
          avatar: payload.picture,
          emailVerified: payload.email_verified,
        };
      }
    } catch (libErr) {
      console.warn('google-auth-library verifyIdToken failed, trying tokeninfo endpoint:', libErr.message);
    }

    // B. Direct Google tokeninfo API verification fallback
    try {
      const res = await axios.get(`https://oauth2.googleapis.com/tokeninfo?id_token=${token}`, { timeout: 8000 });
      const data = res.data;
      if (data && data.email && (data.sub || data.user_id)) {
        if (googleClientId && data.aud && data.aud !== googleClientId) {
          throw new Error('Token audience mismatch');
        }
        return {
          googleId: data.sub || data.user_id,
          email: data.email.toLowerCase(),
          name: data.name || data.email.split('@')[0],
          avatar: data.picture,
          emailVerified: data.email_verified === 'true' || data.email_verified === true,
        };
      }
    } catch (apiErr) {
      console.error('Google tokeninfo verification failed:', apiErr.response?.data || apiErr.message);
    }
  }

  // 2. If access_token is provided (from Google OAuth2 token client)
  if (accessToken) {
    try {
      const res = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` },
        timeout: 8000,
      });
      const data = res.data;
      if (data && data.email && data.sub) {
        return {
          googleId: data.sub,
          email: data.email.toLowerCase(),
          name: data.name || data.given_name || data.email.split('@')[0],
          avatar: data.picture,
          emailVerified: data.email_verified === true || data.email_verified === 'true',
        };
      }
    } catch (userinfoErr) {
      console.error('Google userinfo verification failed:', userinfoErr.response?.data || userinfoErr.message);
    }
  }

  return null;
};

// POST /api/auth/google
const googleLogin = async (req, res) => {
  try {
    const { credential, idToken, accessToken, role } = req.body;

    if (!credential && !idToken && !accessToken) {
      return res.status(400).json({
        success: false,
        message: 'Google authentication credential is required.',
      });
    }

    // Role Security: Google Sign-in is strictly for Citizen role only
    // Never allow someone to become a Government Officer or access Government Officer profile via Google Sign-In
    if (role && role !== 'citizen') {
      return res.status(403).json({
        success: false,
        code: 'GOV_LOGIN_NOT_ALLOWED',
        message: 'Google Sign-In is only permitted for Citizen accounts. Government officers must sign in with official credentials.',
      });
    }

    // Verify Google token
    const profile = await verifyGoogleToken({ credential, idToken, accessToken });
    if (!profile || !profile.email) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired Google authentication token.',
      });
    }

    // Check if user exists by googleId OR email
    let user = await User.findOne({
      $or: [{ googleId: profile.googleId }, { email: profile.email }],
    });

    let isNew = false;

    if (user) {
      // Role enforcement check: If the existing account is an official Government account,
      // block login via Citizen Google OAuth to prevent privilege escalation or portal confusion
      if (user.role === 'government') {
        return res.status(403).json({
          success: false,
          code: 'GOV_ACCOUNT_CONFLICT',
          message: 'This email is registered to a Government Officer account. Please use Government Login with your official credentials.',
        });
      }

      if (!user.isActive) {
        return res.status(403).json({
          success: false,
          message: 'Account is deactivated. Please contact support.',
        });
      }

      // Link googleId if not linked yet
      let needsSave = false;
      if (!user.googleId) {
        user.googleId = profile.googleId;
        needsSave = true;
      }
      if (!user.avatar && profile.avatar) {
        user.avatar = profile.avatar;
        needsSave = true;
      }
      if (needsSave) {
        await user.save();
      }
    } else {
      // Create new Citizen user
      isNew = true;
      user = await User.create({
        name: profile.name,
        email: profile.email,
        googleId: profile.googleId,
        authProvider: 'google',
        role: 'citizen',
        avatar: profile.avatar || undefined,
        isActive: true,
      });
    }

    // Generate JWT token using existing auth mechanism
    const token = generateToken(user._id);

    return res.json({
      success: true,
      message: isNew ? 'Citizen account created with Google successfully!' : 'Logged in with Google successfully!',
      isNew,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        department: user.department,
        organization: user.organization,
        avatar: user.avatar,
        authProvider: user.authProvider,
      },
    });
  } catch (error) {
    console.error('Google login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Google authentication processing failed. Please try again.',
    });
  }
};

module.exports = { register, login, forgotPassword, getProfile, googleLogin };
