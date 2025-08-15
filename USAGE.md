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
- `/uistate` - Show current UI state
- `/clearui` - Clear all UI elements

### 3D TextUI Commands
- `/create3dtextui [x] [y] [z] [displayDist] [interactDist] [text]` - Create a 3D TextUI
  - Example: `/create3dtextui 100.0 200.0 30.0 5.0 1.5 "Press E to interact"`
- `/remove3dtextui [id]` - Remove a specific 3D TextUI
- `/list3dtextui` - List all active 3D TextUIs
- `/clear3dtextui` - Clear all 3D TextUIs

### Notification Commands
- `/notify [type] [title] [text]` - Show a single notification
  - Example: `/notify success "Success!" "Operation completed"`
- `/notifytest` - Test all notification types automatically

### Context Menu Commands
- `/context` - Show a sample context menu with multiple options
- `/vehiclemenu` - Show vehicle-specific context menu
- `/playermenu` - Show player-specific context menu

### Text UI Commands
- `/textui [text]` - Show Text UI with custom text
  - Example: `/textui Press [E] to interact`
- `/hidetextui` - Hide the currently displayed Text UI
- `/interactionui [text]` - Show interaction UI with key hint
- `/textuipos` - Test all Text UI positions automatically

### Progress Bar Commands
- `/progress [duration] [label]` - Show progress bar
  - Example: `/progress 5000 Loading data...`
- `/progresstest` - Test different progress bar types

### Alert Dialog Commands
- `/alert [title] [text]` - Show alert dialog
  - Example: `/alert Warning "Are you sure?"`
- `/confirm [title] [text]` - Show confirmation dialog

## 🔧 Export Functions

### ========================================
### 3D TEXTUI SYSTEM
### ========================================

#### Create 3D TextUI
```lua
exports['gg-uipack']:Create3DTextUI(coords, displayDist, interactDist, enableKeyClick, keyNum, key, text, events)
```

**Parameters:**
- `coords` (vector3): 3D coordinates where the TextUI will be displayed
- `displayDist` (number): Distance at which the 3D text becomes visible (e.g., 5.0)
- `interactDist` (number): Distance at which interaction becomes possible (e.g., 1.5)
- `enableKeyClick` (boolean): Whether key press should trigger events
- `keyNum` (number): FiveM key code (e.g., 38 for E key)
- `key` (string): Key display text (e.g., 'E')
- `text` (string): Text to display
- `events` (table): Array of functions or commands to execute on interaction

**Returns:** ID of the created 3D TextUI

**Example:**
```lua
local coords = vector3(100.0, 200.0, 30.0)
local events = {
    function()
        -- Custom function
        exports['gg-uipack']:NotifySuccess('Interaction', 'Action completed!')
    end,
    'your_command_here' -- Command string
}

local id = exports['gg-uipack']:Create3DTextUI(
    coords,    -- coordinates
    5.0,       -- display distance
    1.5,       -- interaction distance
    true,      -- enable key click
    38,        -- E key (FiveM key code)
    'E',       -- display key
    'Press E to enter vehicle', -- text
    events     -- events array
)
```

#### Remove 3D TextUI
```lua
exports['gg-uipack']:Remove3DTextUI(id)
```

**Parameters:**
- `id` (number): ID of the 3D TextUI to remove

**Returns:** true if successful, false if not found

**Example:**
```lua
local success = exports['gg-uipack']:Remove3DTextUI(1)
if success then
    print('3D TextUI removed successfully')
end
```

#### Update 3D TextUI
```lua
exports['gg-uipack']:Update3DTextUI(id, data)
```

**Parameters:**
- `id` (number): ID of the 3D TextUI to update
- `data` (table): Table containing fields to update

**Returns:** true if successful, false if not found

**Example:**
```lua
local updateData = {
    text = 'New text here',
    displayDist = 7.0,
    interactDist = 2.0
}
local success = exports['gg-uipack']:Update3DTextUI(1, updateData)
```

#### Get Active 3D TextUIs
```lua
exports['gg-uipack']:GetActive3DTextUIs()
```

**Returns:** Array of active 3D TextUIs with their data

**Example:**
```lua
local active = exports['gg-uipack']:GetActive3DTextUIs()
for _, item in ipairs(active) do
    print('ID: ' .. item.id .. ' - Text: ' .. item.data.text)
end
```

#### Clear All 3D TextUIs
```lua
exports['gg-uipack']:ClearAll3DTextUIs()
```

**Returns:** Number of 3D TextUIs that were cleared

**Example:**
```lua
local count = exports['gg-uipack']:ClearAll3DTextUIs()
print('Cleared ' .. count .. ' 3D TextUIs')
```

### ========================================
### NOTIFICATION SYSTEM
### ========================================

#### Main Notification Function
```lua
exports['gg-uipack']:Notify(title, text, type, duration, position)
```

**Parameters:**
- `title` (string): Notification title
- `text` (string): Notification message
- `type` (string): 'success', 'error', 'info', 'warning'
- `duration` (number): Duration in milliseconds (default: 5000)
- `position` (string): Position on screen (default: 'top-right')

**Example:**
```lua
exports['gg-uipack']:Notify('Success!', 'Operation completed', 'success', 5000, 'top-right')
```

#### Quick Notification Functions
```lua
-- Success notification
exports['gg-uipack']:NotifySuccess(title, text, duration, position)

-- Error notification
exports['gg-uipack']:NotifyError(title, text, duration, position)

-- Info notification
exports['gg-uipack']:NotifyInfo(title, text, duration, position)

-- Warning notification
exports['gg-uipack']:NotifyWarning(title, text, duration, position)
```

**Examples:**
```lua
exports['gg-uipack']:NotifySuccess('Vehicle Started', 'Engine is now running')
exports['gg-uipack']:NotifyError('Connection Failed', 'Unable to connect to server')
exports['gg-uipack']:NotifyInfo('New Message', 'You have a new message')
exports['gg-uipack']:NotifyWarning('Low Fuel', 'Fuel level is getting low')
```

### ========================================
### CONTEXT MENU SYSTEM
### ========================================

#### Main Context Menu Function
```lua
exports['gg-uipack']:ShowContextMenu(items, callback, position)
```

**Parameters:**
- `items` (table): Array of menu items
- `callback` (function): Optional callback function
- `position` (string): Menu position (default: 'center')

**Item Structure:**
```lua
{
    icon = 'car',           -- Icon name
    text = 'Vehicle Menu',  -- Display text
    action = 'vehicle_menu' -- Action identifier
}
```

**Available Icons:** car, user, package, settings, bell, info, check, x, alert

**Example:**
```lua
local items = {
    { icon = 'car', text = 'Enter Vehicle', action = 'enter_vehicle' },
    { icon = 'car', text = 'Lock/Unlock', action = 'toggle_lock' },
    { icon = 'settings', text = 'Settings', action = 'settings' },
    { icon = 'x', text = 'Close', action = 'close' }
}
exports['gg-uipack']:ShowContextMenu(items)
```

#### Quick Context Menu Functions
```lua
-- Show vehicle menu
exports['gg-uipack']:ShowVehicleMenu()

-- Show player menu
exports['gg-uipack']:ShowPlayerMenu()
```

### ========================================
### TEXT UI SYSTEM
### ========================================

#### Main Text UI Function
```lua
exports['gg-uipack']:ShowTextUI(text, position, color, style)
exports['gg-uipack']:HideTextUI()
```

**Parameters:**
- `text` (string): Text to display
- `position` (string): Position on screen
- `color` (string): Text color (hex code)
- `style` (string): UI style

**Positions:** 'top-center', 'center', 'bottom-center', 'center-right', 'center-left'
**Styles:** 'default', 'minimal', 'modern', 'gaming', 'circular'

**Example:**
```lua
exports['gg-uipack']:ShowTextUI('Press [E] to interact', 'bottom-center', '#00ff00', 'gaming')
```

#### Quick Text UI Functions
```lua
-- Show interaction UI with key hint
exports['gg-uipack']:ShowInteractionUI(text, key)

-- Show info UI
exports['gg-uipack']:ShowInfoUI(text)
```

**Examples:**
```lua
exports['gg-uipack']:ShowInteractionUI('Enter vehicle', 'E')
exports['gg-uipack']:ShowInfoUI('Welcome to the server!')
```

### ========================================
### PROGRESS BAR SYSTEM
### ========================================

#### Main Progress Bar Function
```lua
exports['gg-uipack']:ShowProgress(label, duration, color, style, callback)
exports['gg-uipack']:HideProgress()
```

**Parameters:**
- `label` (string): Progress label
- `duration` (number): Duration in milliseconds
- `color` (string): Progress color
- `style` (string): Progress style
- `callback` (function): Optional completion callback

**Colors:** 'primary', 'success', 'error', 'warning', 'info'
**Styles:** 'horizontal', 'circular'

**Example:**
```lua
exports['gg-uipack']:ShowProgress('Loading...', 5000, 'primary', 'circular', function()
    print('Progress completed!')
end)
```

#### Quick Progress Functions
```lua
-- Show loading progress (circular)
exports['gg-uipack']:ShowLoadingProgress(label, duration)

-- Show action progress (horizontal)
exports['gg-uipack']:ShowActionProgress(label, duration)
```

**Examples:**
```lua
exports['gg-uipack']:ShowLoadingProgress('Processing data...', 3000)
exports['gg-uipack']:ShowActionProgress('Delivering package...', 10000)
```

### ========================================
### ALERT DIALOG SYSTEM
### ========================================

#### Main Alert Dialog Function
```lua
exports['gg-uipack']:ShowAlert(title, text, buttons, callback)
```

**Parameters:**
- `title` (string): Dialog title
- `text` (string): Dialog message
- `buttons` (table): Array of button objects
- `callback` (function): Optional button action callback

**Button Structure:**
```lua
{
    text = 'Yes',           -- Button text
    action = 'confirm'      -- Action identifier
}
```

**Example:**
```lua
local buttons = {
    { text = 'Purchase', action = 'buy_item' },
    { text = 'Cancel', action = 'cancel_purchase' }
}
exports['gg-uipack']:ShowAlert('Purchase Confirmation', 'Buy this item for $500?', buttons)
```

#### Quick Alert Functions
```lua
-- Show confirmation dialog
exports['gg-uipack']:ShowConfirmDialog(title, text, callback)

-- Show info dialog
exports['gg-uipack']:ShowInfoDialog(title, text)
```

**Examples:**
```lua
exports['gg-uipack']:ShowConfirmDialog('Delete Item', 'Are you sure you want to delete this item?', function(action)
    if action == 'confirm' then
        -- Handle confirmation
        exports['gg-uipack']:NotifySuccess('Deleted', 'Item deleted successfully')
    end
end)

exports['gg-uipack']:ShowInfoDialog('Information', 'This is an informational message')
```

### ========================================
### SETTINGS SYSTEM
### ========================================

```lua
-- Open settings panel
exports['gg-uipack']:OpenSettings()
```

### ========================================
### UTILITY FUNCTIONS
### ========================================

```lua
-- Check if any UI is displayed
local isDisplayed = exports['gg-uipack']:IsUIDisplayed()

-- Get current UI state
local state = exports['gg-uipack']:GetUIState()

-- Clear all UI elements
exports['gg-uipack']:ClearAllUI()
```

## 🎯 Advanced Usage Examples

### 3D TextUI System Examples

#### Vehicle Interaction System
```lua
-- Create 3D TextUI for vehicle entry
local vehicleCoords = GetEntityCoords(vehicle)
local events = {
    function()
        -- Enter vehicle logic
        TaskEnterVehicle(PlayerPedId(), vehicle, -1, -1, 1.0, 1, 0)
        exports['gg-uipack']:NotifySuccess('Vehicle', 'Entering vehicle...')
    end
}

local textUIId = exports['gg-uipack']:Create3DTextUI(
    vehicleCoords,
    5.0,   -- display distance
    1.5,   -- interaction distance
    true,  -- enable key click
    38,    -- E key
    'E',   -- display key
    'Press E to enter vehicle',
    events
)

-- Remove when vehicle is destroyed
AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() == resourceName then
        exports['gg-uipack']:Remove3DTextUI(textUIId)
    end
end)
```

#### Shop System with 3D TextUI
```lua
-- Create shop interaction point
local shopCoords = vector3(100.0, 200.0, 30.0)
local shopEvents = {
    function()
        -- Show shop menu
        local shopItems = {
            { icon = 'package', text = 'Buy Food - $10', action = 'buy_food' },
            { icon = 'package', text = 'Buy Drink - $5', action = 'buy_drink' },
            { icon = 'x', text = 'Close', action = 'close' }
        }
        exports['gg-uipack']:ShowContextMenu(shopItems)
    end
}

local shopTextUI = exports['gg-uipack']:Create3DTextUI(
    shopCoords,
    7.0,   -- display distance
    2.0,   -- interaction distance
    true,  -- enable key click
    38,    -- E key
    'E',   -- display key
    'Press E to open shop',
    shopEvents
)
```

#### Job System with 3D TextUI
```lua
-- Create job start point
local jobCoords = vector3(150.0, 250.0, 30.0)
local jobEvents = {
    function()
        -- Start job
        exports['gg-uipack']:ShowActionProgress('Starting job...', 3000)
        -- ... job logic
        exports['gg-uipack']:NotifySuccess('Job Started', 'Job has begun!')
    end
}

local jobTextUI = exports['gg-uipack']:Create3DTextUI(
    jobCoords,
    6.0,   -- display distance
    1.5,   -- interaction distance
    true,  -- enable key click
    38,    -- E key
    'E',   -- display key
    'Press E to start delivery job',
    jobEvents
)
```

#### Dynamic 3D TextUI Updates
```lua
-- Create initial 3D TextUI
local coords = vector3(200.0, 300.0, 30.0)
local events = {
    function()
        -- Handle interaction
        print('Interaction triggered!')
    end
}

local textUIId = exports['gg-uipack']:Create3DTextUI(
    coords, 5.0, 1.5, true, 38, 'E', 'Initial text', events
)

-- Update text based on conditions
Citizen.CreateThread(function()
    while true do
        Citizen.Wait(5000)
        
        -- Example: Update text based on time
        local hour = GetClockHours()
        local newText = ''
        
        if hour >= 6 and hour < 18 then
            newText = 'Press E to open (Open)'
        else
            newText = 'Press E to open (Closed)'
        end
        
        -- Update the 3D TextUI
        exports['gg-uipack']:Update3DTextUI(textUIId, {text = newText})
    end
end)
```

#### Multiple 3D TextUIs for Complex Systems
```lua
-- Create multiple interaction points for a building
local buildingPoints = {
    {coords = vector3(100.0, 200.0, 30.0), text = 'Press E to enter building'},
    {coords = vector3(105.0, 200.0, 30.0), text = 'Press F to use elevator'},
    {coords = vector3(110.0, 200.0, 30.0), text = 'Press G to access roof'}
}

local textUIIds = {}

for i, point in ipairs(buildingPoints) do
    local events = {
        function()
            exports['gg-uipack']:NotifyInfo('Building', 'Accessing ' .. point.text)
        end
    }
    
    local keyNum = 38 + i - 1  -- E, F, G keys
    local key = string.char(69 + i - 1)  -- E, F, G
    
    local id = exports['gg-uipack']:Create3DTextUI(
        point.coords,
        4.0,   -- display distance
        1.5,   -- interaction distance
        true,  -- enable key click
        keyNum,
        key,
        point.text,
        events
    )
    
    table.insert(textUIIds, id)
end

-- Clean up all when resource stops
AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() == resourceName then
        for _, id in ipairs(textUIIds) do
            exports['gg-uipack']:Remove3DTextUI(id)
        end
    end
end)
```

### Vehicle Interaction System
```lua
-- Show Text UI when near vehicle
exports['gg-uipack']:ShowInteractionUI('Enter vehicle', 'E')

-- On interaction
exports['gg-uipack']:HideTextUI()
exports['gg-uipack']:ShowLoadingProgress('Starting engine...', 3000)

-- After completion
exports['gg-uipack']:NotifySuccess('Vehicle Started', 'Engine is now running')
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

-- Handle shop actions
RegisterNetEvent('gg-uipack:contextAction')
AddEventHandler('gg-uipack:contextAction', function(action, data)
    if action == 'buy_food' then
        exports['gg-uipack']:ShowConfirmDialog('Purchase Food', 'Buy food for $10?', function(confirmAction)
            if confirmAction == 'confirm' then
                -- Process purchase
                exports['gg-uipack']:ShowActionProgress('Processing purchase...', 2000)
                -- ... purchase logic
            end
        end)
    end
end)
```

### Job System
```lua
-- Start job with progress tracking
exports['gg-uipack']:ShowInteractionUI('Start delivery job', 'E')

-- On job start
exports['gg-uipack']:HideTextUI()
exports['gg-uipack']:ShowActionProgress('Delivering package...', 30000, 'info')
exports['gg-uipack']:NotifyInfo('Job Started', 'Deliver the package to the marked location')

-- Job completion
exports['gg-uipack']:NotifySuccess('Job Complete', 'Package delivered successfully!')
```

### Inventory System
```lua
-- Show item interaction
exports['gg-uipack']:ShowInteractionUI('Use item', 'E')

-- On use
exports['gg-uipack']:HideTextUI()
exports['gg-uipack']:ShowLoadingProgress('Using item...', 2000)

-- Show item menu
local itemActions = {
    { icon = 'package', text = 'Use', action = 'use_item' },
    { icon = 'package', text = 'Drop', action = 'drop_item' },
    { icon = 'package', text = 'Give', action = 'give_item' },
    { icon = 'x', text = 'Close', action = 'close' }
}
exports['gg-uipack']:ShowContextMenu(itemActions)
```

### Confirmation Dialogs
```lua
-- Purchase confirmation
exports['gg-uipack']:ShowConfirmDialog('Purchase Confirmation', 'Buy this item for $500?', function(action)
    if action == 'confirm' then
        -- Process purchase
        exports['gg-uipack']:ShowActionProgress('Processing purchase...', 3000)
        -- ... purchase logic
        exports['gg-uipack']:NotifySuccess('Purchase Complete', 'Item purchased successfully!')
    else
        exports['gg-uipack']:NotifyInfo('Purchase Cancelled', 'Purchase was cancelled')
    end
end)
```

### Error Handling
```lua
-- Show error with retry option
local errorButtons = {
    { text = 'Retry', action = 'retry' },
    { text = 'Cancel', action = 'cancel' }
}
exports['gg-uipack']:ShowAlert('Connection Error', 'Failed to connect to server. Would you like to retry?', errorButtons)

-- Handle retry
RegisterNetEvent('gg-uipack:alertAction')
AddEventHandler('gg-uipack:alertAction', function(action, data)
    if action == 'retry' then
        exports['gg-uipack']:ShowLoadingProgress('Reconnecting...', 5000)
        -- ... retry logic
    end
end)
```

## 🔄 Event Handling

### Context Menu Events
```lua
RegisterNetEvent('gg-uipack:contextAction')
AddEventHandler('gg-uipack:contextAction', function(action, data)
    if action == 'your_action' then
        -- Handle the action
        exports['gg-uipack']:NotifyInfo('Action', 'Action executed successfully')
    end
end)
```

### Alert Dialog Events
```lua
RegisterNetEvent('gg-uipack:alertAction')
AddEventHandler('gg-uipack:alertAction', function(action, data)
    if action == 'confirm' then
        -- Handle confirmation
        exports['gg-uipack']:NotifySuccess('Confirmed', 'Action confirmed!')
    elseif action == 'cancel' then
        -- Handle cancellation
        exports['gg-uipack']:NotifyInfo('Cancelled', 'Action cancelled.')
    end
end)
```

### Progress Complete Events
```lua
RegisterNetEvent('gg-uipack:progressComplete')
AddEventHandler('gg-uipack:progressComplete', function(progressData)
    -- Handle progress completion
    exports['gg-uipack']:NotifySuccess('Complete', progressData.label .. ' completed!')
end)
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

### 3D TextUI Features
- **Dynamic Distance Rendering:** Text appears based on display distance
- **Interactive Zones:** Different behavior at different distances
- **Visual Indicators:** Small markers show interaction points
- **Event System:** Customizable interaction events
- **Real-time Updates:** Modify text and properties dynamically

## 📱 Responsive Design

The UI automatically adapts to different screen sizes and maintains optimal visibility across all resolutions. All components are designed with gaming in mind, ensuring they don't interfere with gameplay while providing clear, modern interfaces.

## 🎨 Design Philosophy

- **One UI 7 Inspired:** Modern, clean design language
- **Gaming Optimized:** Non-intrusive, performance-focused
- **Accessibility:** Clear typography and contrast ratios
- **Customizable:** Extensive theming and positioning options
- **Professional:** Suitable for serious RP servers
- **3D Integration:** Seamless world-space UI elements

## 🚨 Best Practices

1. **Performance:** Use exports efficiently, avoid spamming notifications
2. **UX:** Don't stack too many UI elements simultaneously
3. **Positioning:** Choose appropriate positions based on context
4. **Timing:** Use appropriate durations for different message types
5. **Styling:** Maintain consistency across your server's UI theme
6. **Error Handling:** Always provide user feedback for actions
7. **State Management:** Use utility functions to check UI state
8. **3D TextUI Management:** Clean up 3D TextUIs when no longer needed
9. **Distance Optimization:** Use appropriate display and interaction distances
10. **Event Efficiency:** Keep event functions lightweight

## 🔄 Updates and Maintenance

Settings are automatically saved to localStorage and persist across sessions. The UI Pack is designed to be lightweight and performant, with minimal impact on client performance.

## 📞 Support

For issues, suggestions, or custom implementations, refer to the resource documentation or contact the development team.

---

**Version:** 1.0.0  
**License:** Custom License  
**Compatibility:** FiveM, QBCore, ESX, Standalone

## 📚 Complete Export Reference

### 3D TextUI Functions
- `Create3DTextUI(coords, displayDist, interactDist, enableKeyClick, keyNum, key, text, events)`
- `Remove3DTextUI(id)`
- `Update3DTextUI(id, data)`
- `GetActive3DTextUIs()`
- `ClearAll3DTextUIs()`

### Main Functions
- `Notify(title, text, type, duration, position)`
- `ShowContextMenu(items, callback, position)`
- `ShowTextUI(text, position, color, style)`
- `ShowProgress(label, duration, color, style, callback)`
- `ShowAlert(title, text, buttons, callback)`

### Quick Functions
- `NotifySuccess(title, text, duration, position)`
- `NotifyError(title, text, duration, position)`
- `NotifyInfo(title, text, duration, position)`
- `NotifyWarning(title, text, duration, position)`
- `ShowVehicleMenu()`
- `ShowPlayerMenu()`
- `ShowInteractionUI(text, key)`
- `ShowConfirmDialog(title, text, callback)`
- `ShowLoadingProgress(label, duration)`
- `ShowActionProgress(label, duration)`

### Utility Functions
- `IsUIDisplayed()`
- `GetUIState()`
- `ClearAllUI()`
- `OpenSettings()`
- `HideTextUI()`
- `HideProgress()`