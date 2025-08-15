# GG UI Pack - FiveM

Modern, comprehensive UI component library for FiveM servers built with React, TypeScript, and TailwindCSS following One UI 7 design principles.

## 🚀 Features

- **Modern UI Components**: Built with React 18 and TypeScript
- **One UI 7 Design**: Samsung's latest design language
- **TailwindCSS**: Utility-first CSS framework
- **3D TextUI System**: Interactive world-space UI elements
- **Responsive Design**: Works on all screen resolutions
- **Performance Optimized**: Lightweight and fast
- **Easy Integration**: Simple export functions

## 📦 Components

### Core UI Components
- **Notification System**: Success, Error, Info, Warning notifications
- **Context Menu**: Interactive menus with icons and actions
- **Text UI**: Screen overlay text with multiple styles
- **Progress Bar**: Horizontal and circular progress indicators
- **Alert Dialog**: Confirmation and information dialogs
- **Settings Panel**: Customizable UI preferences

### 3D TextUI System
- **World-Space UI**: Interactive elements in 3D world
- **Distance-Based Rendering**: Smart visibility management
- **Event System**: Customizable interaction events
- **Multiple Styles**: Gaming, Modern, Minimal, Circular themes

## 🛠️ Installation

1. **Download the resource**
   ```bash
   git clone https://github.com/yourusername/gg-uipack.git
   ```

2. **Install dependencies**
   ```bash
   cd gg-uipack
   npm install
   ```

3. **Build the project**
   ```bash
   npm run build
   ```

4. **Add to server.cfg**
   ```cfg
   ensure gg-uipack
   ```

5. **Restart your server**

## 🔧 Usage

### Basic Notifications
```lua
-- Success notification
exports['gg-uipack']:NotifySuccess('Success!', 'Operation completed')

-- Error notification
exports['gg-uipack']:NotifyError('Error!', 'Something went wrong')

-- Info notification
exports['gg-uipack']:NotifyInfo('Info', 'Here is some information')

-- Warning notification
exports['gg-uipack']:NotifyWarning('Warning', 'Please be careful')
```

### 3D TextUI System
```lua
-- Create 3D TextUI
local coords = vector3(100.0, 200.0, 30.0)
local events = {
    function()
        -- Handle interaction
        exports['gg-uipack']:NotifySuccess('Interaction', 'Action completed!')
    end
}

local id = exports['gg-uipack']:Create3DTextUI(
    coords,    -- coordinates
    5.0,       -- display distance
    1.5,       -- interaction distance
    true,      -- enable key click
    38,        -- E key
    'E',       -- display key
    'Press E to interact', -- text
    events     -- events array
)

-- Remove 3D TextUI
exports['gg-uipack']:Remove3DTextUI(id)
```

### Context Menus
```lua
local items = {
    { icon = 'car', text = 'Enter Vehicle', action = 'enter_vehicle' },
    { icon = 'settings', text = 'Settings', action = 'settings' },
    { icon = 'x', text = 'Close', action = 'close' }
}

exports['gg-uipack']:ShowContextMenu(items)
```

### Progress Bars
```lua
-- Show progress bar
exports['gg-uipack']:ShowProgress('Loading...', 5000, 'primary')

-- Show loading progress (circular)
exports['gg-uipack']:ShowLoadingProgress('Processing...', 3000)

-- Show action progress (horizontal)
exports['gg-uipack']:ShowActionProgress('Delivering...', 10000)
```

### Alert Dialogs
```lua
-- Confirmation dialog
exports['gg-uipack']:ShowConfirmDialog('Confirm', 'Are you sure?', function(action)
    if action == 'confirm' then
        -- Handle confirmation
        print('Confirmed!')
    end
end)
```

## 🎮 Test Commands

### General Commands
- `/ui` - Open UI demo
- `/uisettings` - Open settings panel
- `/uitest` - Test all components
- `/uistate` - Show current UI state
- `/clearui` - Clear all UI elements

### 3D TextUI Commands
- `/create3dtextui [x] [y] [z] [displayDist] [interactDist] [text]`
- `/remove3dtextui [id]`
- `/list3dtextui`
- `/clear3dtextui`

### Component Test Commands
- `/notifytest` - Test notifications
- `/context` - Test context menu
- `/textui [text]` - Test text UI
- `/progress [duration] [label]` - Test progress bar
- `/alert [title] [text]` - Test alert dialog

## 📁 File Structure

```
gg-uipack/
├── client/
│   ├── src/           # React source code
│   ├── dist/          # Built files (after npm run build)
│   └── index.html     # Main HTML file
├── client.lua         # FiveM client script
├── fxmanifest.lua     # FiveM manifest
├── package.json       # Node.js dependencies
├── vite.config.ts     # Build configuration
└── README.md          # This file
```

## 🔌 Events

### Client Events
- `gg-uipack:contextAction` - Context menu actions
- `gg-uipack:alertAction` - Alert dialog actions
- `gg-uipack:progressComplete` - Progress completion
- `gg-uipack:3dtextuiAction` - 3D TextUI actions

### NUI Messages
- `fivem:notify` - Show notification
- `fivem:context` - Show context menu
- `fivem:textui` - Show text UI
- `fivem:3dtextui` - Show 3D TextUI
- `fivem:progress` - Show progress bar
- `fivem:alert` - Show alert dialog

## 🎨 Customization

### Settings
- Notification positions and styles
- Text UI backgrounds and themes
- Progress bar styles and colors
- Context menu appearances
- 3D TextUI themes

### Themes
- **Default**: Clean, professional design
- **Minimal**: Simple, borderless style
- **Modern**: Gradient effects and shadows
- **Gaming**: Cyan theme with monospace fonts
- **Circular**: Fully rounded design

## 🚀 Performance

- **Optimized Build**: Minified and compressed assets
- **Lazy Loading**: Components load only when needed
- **Efficient Rendering**: React 18 concurrent features
- **Memory Management**: Proper cleanup and event handling

## 📱 Compatibility

- **FiveM**: All versions
- **Frameworks**: QBCore, ESX, Standalone
- **Browsers**: Modern browsers (Chrome, Firefox, Edge)
- **Platforms**: Windows, Linux, macOS

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/gg-uipack/issues)
- **Discord**: Join our community server
- **Documentation**: [USAGE.md](USAGE.md)

## 🙏 Credits

- **Design Inspiration**: Samsung One UI 7
- **UI Components**: Radix UI
- **Styling**: TailwindCSS
- **Framework**: React 18
- **Build Tool**: Vite

---

**Version:** 1.0.0  
**Last Updated:** December 2024  
**Maintainer:** GG Development Team
