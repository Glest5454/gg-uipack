# GG UI Pack - Usage Documentation

A modern, comprehensive UI component library for FiveM servers built with React, TypeScript, and TailwindCSS following One UI 7 design principles.

## 🚀 Quick Start

### Installation
1. Download the resource and place it in your `resources` folder
2. Add `ensure gg-uipack` to your `server.cfg`
3. Restart your server

### Basic Usage
```lua
-- Open the UI demo
/ui

-- Open settings
/uisettings
```

## 📋 Available Commands

### General Commands
- `/ui` - Open the UI Pack demo interface
- `/uisettings` - Open the settings panel
- `/uitest` - Run comprehensive test of all components

### Notification Commands
- `/notify [type] [title] [text]` - Show a single notification
  - Example: `/notify success "Success!" "Operation completed"`
- `/notifytest` - Test all notification types automatically

### Context Menu Commands
- `/context` - Show a sample context menu with multiple options

### Text UI Commands
- `/textui [text]` - Show Text UI with custom text
  - Example: `/textui Press [E] to interact`
- `/hidetextui` - Hide the currently displayed Text UI
- `/textuipos` - Test all Text UI positions automatically

### Progress Bar Commands
- `/progress [duration] [label]` - Show progress bar
  - Example: `/progress 5000 Loading data...`
- `/progresstest` - Test different progress bar types

### Alert Dialog Commands
- `/alert [title] [text]` - Show alert dialog
  - Example: `/alert Warning "Are you sure?"`

## 🔧 Export Functions

### Notifications
```lua
-- Basic notification
exports['gg-uipack']:Notify(title, text, type, duration)

-- Examples
exports['gg-uipack']:Notify('Success!', 'Operation completed', 'success')
exports['gg-uipack']:Notify('Error!', 'Something went wrong', 'error')
exports['gg-uipack']:Notify('Info', 'Useful information', 'info')
```

**Parameters:**
- `title` (string): Notification title
- `text` (string): Notification message
- `type` (string): 'success', 'error', 'info'
- `duration` (number): Duration in milliseconds (default: 5000)

### Context Menu
```lua
-- Show context menu
exports['gg-uipack']:ShowContextMenu(items, callback)

-- Example
local items = {
    { icon = 'car', text = 'Vehicle Menu', action = 'vehicle_menu' },
    { icon = 'user', text = 'Player Menu', action = 'player_menu' },
    { icon = 'package', text = 'Inventory', action = 'inventory' }
}
exports['gg-uipack']:ShowContextMenu(items)
```

**Available Icons:** car, user, package, settings, bell, info, check, x, alert

### Text UI
```lua
-- Show Text UI
exports['gg-uipack']:ShowTextUI(text, position, color)

-- Hide Text UI
exports['gg-uipack']:HideTextUI()

-- Examples
exports['gg-uipack']:ShowTextUI('Press [E] to interact')
exports['gg-uipack']:ShowTextUI('Hold [F] for menu', 'center', '#00ff00')
```

**Positions:** 'top-center', 'center', 'bottom-center', 'center-right', 'center-left'

### Progress Bar
```lua
-- Show progress bar
exports['gg-uipack']:ShowProgress(label, duration, color)

-- Examples
exports['gg-uipack']:ShowProgress('Loading...', 5000, 'primary')
exports['gg-uipack']:ShowProgress('Processing', 3000, 'success')
```

**Colors:** 'primary', 'success', 'error', 'warning', 'info'

### Alert Dialog
```lua
-- Show alert dialog
exports['gg-uipack']:ShowAlert(title, text, buttons)

-- Example
local buttons = {
    { text = 'Yes', action = 'confirm' },
    { text = 'No', action = 'cancel' }
}
exports['gg-uipack']:ShowAlert('Confirmation', 'Are you sure?', buttons)
```

### Settings
```lua
-- Open settings panel
exports['gg-uipack']:OpenSettings()
```

## 🎨 Customization Features

### Notification Settings
- **Positions:** Top-right, Top-left, Bottom-right, Bottom-left, Center-right, Center-left, Center
- **Gradient Backgrounds:** Toggle type-based gradient backgrounds
- **Time-based Progress:** Circular progress indicators that animate based on remaining time
- **Icon Glow Effects:** Type-based colored glow effects

### Progress Bar Settings
- **Styles:** Horizontal (with container) or Circular (standalone)
- **Colors:** Automatic type-based coloring
- **Animations:** Smooth progress animations

### Text UI Settings
- **Positions:** Top-center, Center, Bottom-center, Center-right, Center-left
- **Backgrounds:** Transparent or Semi-transparent
- **Styles:** 
  - Default: Standard rounded design
  - Minimal: Clean, simple appearance
  - Modern: Gradient effects and enhanced styling
  - Gaming: Cyan-themed with monospace font
  - Circular: Fully rounded design

### Context Menu Settings
- **Styles:**
  - Default: Rounded corners with full styling
  - Minimal: Clean design without borders
  - Rounded: Fully circular design
- **Backgrounds:** Default or Transparent options

## 🔧 Event Handling

### Context Menu Events
```lua
-- Listen for context menu actions
RegisterNetEvent('gg-uipack:contextAction')
AddEventHandler('gg-uipack:contextAction', function(action, data)
    if action == 'your_action' then
        -- Handle the action
    end
end)
```

### Alert Dialog Events
```lua
-- Listen for alert actions
RegisterNetEvent('gg-uipack:alertAction')
AddEventHandler('gg-uipack:alertAction', function(action, data)
    if action == 'confirm' then
        -- Handle confirmation
    elseif action == 'cancel' then
        -- Handle cancellation
    end
end)
```

## 🎯 Advanced Usage Examples

### Vehicle Interaction System
```lua
-- Show Text UI when near vehicle
exports['gg-uipack']:ShowTextUI('Press [E] to enter vehicle', 'bottom-center')

-- On interaction
exports['gg-uipack']:HideTextUI()
exports['gg-uipack']:ShowProgress('Starting engine...', 3000, 'primary')

-- After completion
exports['gg-uipack']:Notify('Vehicle Started', 'Engine is now running', 'success')
```

### Shop System
```lua
-- Show context menu for shop
local shopItems = {
    { icon = 'package', text = 'Buy Food - $10', action = 'buy_food' },
    { icon = 'package', text = 'Buy Drink - $5', action = 'buy_drink' },
    { icon = 'x', text = 'Close', action = 'close' }
}
exports['gg-uipack']:ShowContextMenu(shopItems)
```

### Job System
```lua
-- Start job with progress tracking
exports['gg-uipack']:ShowTextUI('Press [E] to start delivery job', 'center-right')

-- On job start
exports['gg-uipack']:HideTextUI()
exports['gg-uipack']:ShowProgress('Delivering package...', 30000, 'info')
exports['gg-uipack']:Notify('Job Started', 'Deliver the package to the marked location', 'info')
```

### Confirmation Dialogs
```lua
-- Purchase confirmation
local buttons = {
    { text = 'Purchase', action = 'buy_item' },
    { text = 'Cancel', action = 'cancel_purchase' }
}
exports['gg-uipack']:ShowAlert('Purchase Confirmation', 'Buy this item for $500?', buttons)
```

## 📱 Responsive Design

The UI automatically adapts to different screen sizes and maintains optimal visibility across all resolutions. All components are designed with gaming in mind, ensuring they don't interfere with gameplay while providing clear, modern interfaces.

## 🎨 Design Philosophy

- **One UI 7 Inspired:** Modern, clean design language
- **Gaming Optimized:** Non-intrusive, performance-focused
- **Accessibility:** Clear typography and contrast ratios
- **Customizable:** Extensive theming and positioning options
- **Professional:** Suitable for serious RP servers

## 🚨 Best Practices

1. **Performance:** Use exports efficiently, avoid spamming notifications
2. **UX:** Don't stack too many UI elements simultaneously
3. **Positioning:** Choose appropriate positions based on context
4. **Timing:** Use appropriate durations for different message types
5. **Styling:** Maintain consistency across your server's UI theme

## 🔄 Updates and Maintenance

Settings are automatically saved to localStorage and persist across sessions. The UI Pack is designed to be lightweight and performant, with minimal impact on client performance.

## 📞 Support

For issues, suggestions, or custom implementations, refer to the resource documentation or contact the development team.

---

**Version:** 1.0.0  
**License:** Custom License  
**Compatibility:** FiveM, QBCore, ESX, Standalone