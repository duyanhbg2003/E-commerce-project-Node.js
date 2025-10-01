const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const Users = require("../models/User");

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,       // từ Google Cloud
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL, // nên đưa vào .env
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const email = profile.emails?.[0]?.value;
        let user = await Users.findOne({ email });

        if (!user) {
            // Nếu chưa có user thì tạo mới
            user = await Users.create({
                fullName: profile.displayName,
                email,
                password: "", // không cần password
                phone: ""
            });
        }

        return done(null, user);
    } catch (err) {
        return done(err, null);
    }
}));

// serialize / deserialize user cho session
passport.serializeUser((user, done) => {
    done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await Users.findById(id);
        done(null, user);
    } catch (err) {
        done(err, null);
    }
});

module.exports = passport;
