# 🎮 Sick Leave Game Feature - Documentation

## Overview

A fun, gaming-themed alternative to the traditional sick leave submission form! This feature gamifies the sick leave process with a colorful spin wheel that generates creative excuses for your sick leave.

---

## 🎯 Features

### 1. **Interactive Spin Wheel**
- Beautiful SVG-based spinning wheel with 12 colorful segments
- Smooth physics-based rotation animation
- 12 hilarious sick leave excuses to choose from
- Random landing with proper probability distribution

### 2. **Gaming Experience**
- **Score System**: Earn points with each spin
- **Spin Counter**: Track how many times you've spun
- **Visual Rewards**: Animated confetti celebration on submission
- **Engaging UI**: Gaming-inspired design with floating emojis and animated backgrounds

### 3. **Multi-Stage Flow**
1. **Intro Stage**: Welcome screen with game rules
2. **Spinning Stage**: Interactive wheel spinning
3. **Result Stage**: Display selected excuse with option to spin again or proceed
4. **Submission Stage**: Standard date/duration form with your selected excuse pre-filled

### 4. **Sick Leave Excuses** (12 Creative Options)
- 🤧 Monday Blues with fever
- 🦷 Emergency dental rebellion
- 🤢 Food poisoning adventures
- 😴 Bed hostage situation
- 🤕 Tripping over ambition
- 🌡️ Fever higher than productivity
- 😷 Mysterious illness
- 🏥 Doctor's contemplation orders
- 💊 Extreme couch gravity
- 🤒 Immune system surprise party
- 🦠 Office plague patient zero
- 😵 Vertigo attack

---

## 📁 Files Created

### **New Components**

1. **`frontend/src/components/Leave/SickLeaveGame.js`**
   - Main game component
   - State management for game flow
   - Integration with leave submission API
   - 350+ lines of React code

2. **`frontend/src/components/Leave/SpinWheel.js`**
   - Reusable spin wheel component
   - SVG-based visualization
   - Physics-based animation
   - 150+ lines of code

### **New Stylesheets**

3. **`frontend/src/components/Leave/SickLeaveGame.css`**
   - Gaming-themed styles
   - Gradient backgrounds
   - Animations (floating, pulsing, bouncing)
   - Responsive design
   - 500+ lines of CSS

4. **`frontend/src/components/Leave/SpinWheel.css`**
   - Wheel-specific styles
   - Rotation animations
   - Button effects
   - Responsive adjustments

### **Modified Files**

5. **`frontend/src/App.js`**
   - Added `/sick-leave-game` route
   - Imported SickLeaveGame component

6. **`frontend/src/components/Layout/Header.js`**
   - Added "🎮 Sick Leave Game" navigation link
   - Special styling class for the new link

7. **`frontend/src/components/Layout/Header.css`**
   - Added `.nav-link-special` styles
   - Pulsing animation for the game link

8. **`frontend/src/components/Dashboard/Dashboard.js`**
   - Added quick link to Sick Leave Game
   - Labeled as "NEW!" feature

9. **`frontend/src/components/Dashboard/Dashboard.css`**
   - Added `.quick-link-game` styles
   - Sparkle animation effect

---

## 🎨 Design Features

### **Color Scheme**
- Purple gradient backgrounds (`#667eea`, `#764ba2`, `#f093fb`)
- Colorful wheel segments (12 vibrant colors)
- Gaming-inspired neon effects

### **Animations**
1. **Background Scroll**: Diagonal stripe pattern animation
2. **Title Pulse**: Gentle pulsing of the main title
3. **Stat Float**: Floating animation for score badges
4. **Icon Bounce**: Bouncing emoji animations
5. **Card Entrance**: Smooth card appearance animations
6. **Confetti Fall**: Celebration confetti on submission
7. **Button Glow**: Pulsing glow effect on buttons
8. **Sparkle Effect**: Twinkling stars on special links

### **Responsive Design**
- Fully responsive for desktop, tablet, and mobile
- Wheel size adapts to screen size
- Mobile-optimized button layouts
- Touch-friendly interactions

---

## 🚀 How to Use

### **For Users**

1. **Access the Game**
   - Click "🎮 Sick Leave Game" in the main navigation
   - Or click "🎮 Sick Leave Game (NEW!)" on the dashboard

2. **Play the Game**
   - Read the welcome message and rules
   - Click "🚀 START GAME"
   - Click "SPIN THE WHEEL!" and watch it spin
   - View your result (funny excuse)
   - Either "🔄 SPIN AGAIN" or "✅ USE THIS EXCUSE"

3. **Submit Leave**
   - Enter your start date and end date
   - Duration is auto-calculated
   - Click "🚀 SUBMIT SICK LEAVE"
   - Watch the confetti celebration! 🎉

### **For Developers**

```javascript
// The SpinWheel component is reusable
import SpinWheel from './components/Leave/SpinWheel';

const options = [
  { emoji: '🎯', text: 'Option 1', category: 'Category A' },
  { emoji: '🎮', text: 'Option 2', category: 'Category B' },
  // ... more options
];

<SpinWheel 
  options={options} 
  onResult={(selectedOption) => console.log(selectedOption)} 
/>
```

---

## 🔧 Technical Details

### **State Management**
- Uses React hooks (`useState`, `useEffect`)
- Manages multiple game states: `intro`, `spinning`, `result`, `submitting`
- Tracks score and spin count

### **API Integration**
- Uses same `/api/leaves` endpoint as regular leave form
- Excuse text is stored in the `reason` field
- Includes category tag for fun analytics

### **Performance**
- Optimized CSS animations
- Efficient React re-renders
- No external heavy dependencies
- Pure CSS animations (no JavaScript animation)

### **Browser Compatibility**
- Works on all modern browsers
- Fallback styles for older browsers
- Touch-friendly for mobile devices

---

## 🎮 Game Mechanics

### **Scoring System**
- Each spin awards 50-100 random points
- Points are cumulative
- Displayed in real-time stat badge

### **Spin Count**
- Tracks total number of spins
- No limit on spins (spin as many times as you like!)
- Encourages finding the perfect excuse

### **Wheel Physics**
- 5-7 full rotations per spin
- Random landing position
- 4-second smooth animation
- Cubic bezier easing for natural feel

---

## 🎯 User Experience Highlights

### **Visual Feedback**
- ✅ Loading states for all actions
- ✅ Error handling with user-friendly messages
- ✅ Success celebrations with confetti
- ✅ Toast notifications
- ✅ Smooth transitions between states

### **Accessibility**
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Screen reader friendly
- High contrast mode compatible

### **Mobile Experience**
- Touch-optimized buttons
- Responsive wheel size
- Mobile-friendly forms
- Smooth animations on all devices

---

## 📊 Integration with Existing System

### **Backend**
- ✅ Uses existing leave submission API
- ✅ No backend changes required
- ✅ Same validation rules apply
- ✅ Date conflict checking works
- ✅ Excuse stored in `reason` field

### **Frontend**
- ✅ Uses existing AuthContext
- ✅ Uses existing ToastContext
- ✅ Follows same design patterns
- ✅ Consistent error handling
- ✅ Integrated navigation

---

## 🐛 Error Handling

The game handles all standard errors:
- Date conflicts (already have leave)
- Invalid date ranges
- Network errors
- API failures
- Validation errors

Users can go back and try different dates if there's a conflict.

---

## 🎨 Customization Options

You can easily customize:

1. **Add More Excuses**: Edit the `excuses` array in `SickLeaveGame.js`
2. **Change Colors**: Modify the gradient colors in `SickLeaveGame.css`
3. **Adjust Animations**: Tweak animation durations and easing
4. **Scoring**: Change point calculation logic
5. **Wheel Segments**: Add/remove excuse options

---

## 📱 Screenshots Flow

1. **Intro Screen**: Welcome message with game rules
2. **Spinning**: Animated wheel in action
3. **Result**: Selected excuse with category badge
4. **Submission**: Date selection with excuse preview
5. **Success**: Confetti celebration!

---

## 🚀 Future Enhancement Ideas

Potential improvements you could add:

1. **Sound Effects**: Add spinning and winning sounds
2. **Achievements**: Unlock badges for different excuses
3. **Leaderboard**: Track who uses the funniest excuses
4. **Custom Excuses**: Let users add their own
5. **Social Sharing**: Share your excuse on social media
6. **Animation Library**: Use Framer Motion for even smoother animations
7. **Themes**: Light/dark mode toggle
8. **Multiplayer**: Spin together with team members

---

## 💡 Key Highlights

✨ **Zero Dependencies Added** - Uses pure React and CSS  
🎨 **Beautiful UI** - Gaming-inspired design  
📱 **Fully Responsive** - Works on all devices  
♿ **Accessible** - Follows WCAG guidelines  
🚀 **Performance** - Lightweight and fast  
🎯 **Fun Factor** - Makes sick leave submission enjoyable!  
🔒 **Secure** - Same validation as regular form  
🎨 **Swinburne Colors** - Matches existing branding  

---

## 🎉 Conclusion

The Sick Leave Game is a delightful addition to your Team Leave Calendar system that:
- Makes a mundane task fun and engaging
- Demonstrates modern web development techniques
- Shows creativity while maintaining functionality
- Provides a unique user experience
- Encourages team engagement

**Have fun spinning! 🎮✨**

---

## 📞 Support

If you have any questions or issues:
- Check the browser console for errors
- Ensure you're logged in
- Verify your dates are valid
- Contact support@swin.edu.au

---

**Created with ❤️ and lots of coffee ☕**
