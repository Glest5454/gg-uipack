-- GG UI Pack - FiveM Client Script
-- Modern UI Components for FiveM servers
-- Version: 1.0.0

local display = false

-- Resource startup
Citizen.CreateThread(function()
    SetNuiFocus(false, false)
    SendNUIMessage({
        type = 'READY',
        data = {}
    })
end)

-- Toggle UI Display
function ToggleUI(show)
    display = show
    SetNuiFocus(show, show)
    SendNUIMessage({
        type = 'SET_DISPLAY',
        data = { display = show }
    })
end

-- Export Functions for other resources
exports('SetDisplay', ToggleUI)

-- Notification Export
exports('Notify', function(title, text, type, duration)
    SendNUIMessage({
        type = 'fivem:notify',
        data = {
            title = title or 'Notification',
            text = text or '',
            type = type or 'info',
            duration = duration or 5000
        }
    })
end)

-- Context Menu Export
exports('ShowContextMenu', function(items, callback)
    SendNUIMessage({
        type = 'fivem:context',
        data = {
            options = {
                items = items or {}
            },
            callback = callback
        }
    })
end)

-- Text UI Export
exports('ShowTextUI', function(text, position, color)
    SendNUIMessage({
        type = 'fivem:textui',
        data = {
            text = text or '',
            position = position or 'bottom-center',
            color = color or '#ffffff'
        }
    })
end)

exports('HideTextUI', function()
    SendNUIMessage({
        type = 'fivem:textui-hide',
        data = {}
    })
end)

-- Progress Bar Export
exports('ShowProgress', function(label, duration, color)
    SendNUIMessage({
        type = 'fivem:progress',
        data = {
            label = label or 'Loading...',
            duration = duration or 5000,
            color = color or 'primary'
        }
    })
end)

-- Alert Dialog Export
exports('ShowAlert', function(title, text, buttons)
    SendNUIMessage({
        type = 'fivem:alert',
        data = {
            title = title or 'Alert',
            text = text or '',
            buttons = buttons or {
                { text = 'OK', action = 'close' }
            }
        }
    })
end)

-- Settings Export
exports('OpenSettings', function()
    SendNUIMessage({
        type = 'fivem:settings',
        data = {}
    })
end)

-- NUI Callbacks
RegisterNUICallback('close', function(data, cb)
    ToggleUI(false)
    cb('ok')
end)

RegisterNUICallback('contextMenuAction', function(data, cb)
    -- Handle context menu actions
    if data.action and data.action ~= '' then
        TriggerEvent('gg-uipack:contextAction', data.action, data.data)
    end
    cb('ok')
end)

RegisterNUICallback('alertAction', function(data, cb)
    -- Handle alert actions
    if data.action and data.action ~= '' then
        TriggerEvent('gg-uipack:alertAction', data.action, data.data)
    end
    cb('ok')
end)

-- Chat Commands for Testing

-- Open UI Pack Demo
RegisterCommand('ui', function()
    ToggleUI(true)
end, false)

-- Notification Tests
RegisterCommand('notify', function(source, args)
    local type = args[1] or 'info'
    local title = args[2] or 'Test Notification'
    local text = table.concat(args, ' ', 3) or 'This is a test notification.'
    
    exports['gg-uipack']:Notify(title, text, type)
end, false)

RegisterCommand('notifytest', function()
    -- Test all notification types
    exports['gg-uipack']:Notify('Success!', 'Operation completed successfully', 'success')
    
    Citizen.Wait(1500)
    exports['gg-uipack']:Notify('Error!', 'Something went wrong', 'error')
    
    Citizen.Wait(1500)
    exports['gg-uipack']:Notify('Information', 'Here is some useful info', 'info')
end, false)

-- Context Menu Tests
RegisterCommand('context', function()
    local items = {
        { icon = 'car', text = 'Vehicle Menu', action = 'vehicle_menu' },
        { icon = 'user', text = 'Player Menu', action = 'player_menu' },
        { icon = 'package', text = 'Inventory', action = 'inventory' },
        { icon = 'settings', text = 'Settings', action = 'settings' }
    }
    
    exports['gg-uipack']:ShowContextMenu(items)
end, false)

-- Text UI Tests
RegisterCommand('textui', function(source, args)
    local text = table.concat(args, ' ') or 'Press [E] to interact'
    exports['gg-uipack']:ShowTextUI(text)
end, false)

RegisterCommand('hidetextui', function()
    exports['gg-uipack']:HideTextUI()
end, false)

RegisterCommand('textuipos', function(source, args)
    local positions = {'top-center', 'center', 'bottom-center', 'center-right', 'center-left'}
    local text = 'Testing position: '
    
    for i, pos in ipairs(positions) do
        Citizen.Wait(2000)
        exports['gg-uipack']:ShowTextUI(text .. pos, pos)
        Citizen.Wait(3000)
        exports['gg-uipack']:HideTextUI()
    end
end, false)

-- Progress Bar Tests
RegisterCommand('progress', function(source, args)
    local duration = tonumber(args[1]) or 5000
    local label = table.concat(args, ' ', 2) or 'Loading...'
    
    exports['gg-uipack']:ShowProgress(label, duration)
end, false)

RegisterCommand('progresstest', function()
    -- Test different progress types
    exports['gg-uipack']:ShowProgress('Processing...', 3000, 'primary')
    
    Citizen.Wait(4000)
    exports['gg-uipack']:ShowProgress('Success Operation', 3000, 'success')
    
    Citizen.Wait(4000)
    exports['gg-uipack']:ShowProgress('Error Handling', 3000, 'error')
end, false)

-- Alert Dialog Tests
RegisterCommand('alert', function(source, args)
    local title = args[1] or 'Alert'
    local text = table.concat(args, ' ', 2) or 'This is a test alert.'
    
    local buttons = {
        { text = 'OK', action = 'confirm' },
        { text = 'Cancel', action = 'cancel' }
    }
    
    exports['gg-uipack']:ShowAlert(title, text, buttons)
end, false)

-- Settings Command
RegisterCommand('uisettings', function()
    exports['gg-uipack']:OpenSettings()
end, false)

-- Comprehensive Test Command
RegisterCommand('uitest', function()
    -- Show notification
    exports['gg-uipack']:Notify('UI Test Started', 'Testing all UI components', 'info')
    
    Citizen.Wait(2000)
    
    -- Show text UI
    exports['gg-uipack']:ShowTextUI('Press [E] to continue test')
    
    Citizen.Wait(3000)
    
    -- Hide text UI and show progress
    exports['gg-uipack']:HideTextUI()
    exports['gg-uipack']:ShowProgress('Running tests...', 4000, 'primary')
    
    Citizen.Wait(5000)
    
    -- Show success notification
    exports['gg-uipack']:Notify('Test Complete', 'All UI components tested successfully!', 'success')
end, false)

-- Event Handlers for Context Menu and Alert Actions
RegisterNetEvent('gg-uipack:contextAction')
AddEventHandler('gg-uipack:contextAction', function(action, data)
    -- Handle context menu actions
    if action == 'vehicle_menu' then
        exports['gg-uipack']:Notify('Vehicle Menu', 'Vehicle menu would open here', 'info')
    elseif action == 'player_menu' then
        exports['gg-uipack']:Notify('Player Menu', 'Player menu would open here', 'info')
    elseif action == 'inventory' then
        exports['gg-uipack']:Notify('Inventory', 'Inventory would open here', 'info')
    elseif action == 'settings' then
        exports['gg-uipack']:OpenSettings()
    end
end)

RegisterNetEvent('gg-uipack:alertAction')
AddEventHandler('gg-uipack:alertAction', function(action, data)
    -- Handle alert actions
    if action == 'confirm' then
        exports['gg-uipack']:Notify('Confirmed', 'You clicked OK', 'success')
    elseif action == 'cancel' then
        exports['gg-uipack']:Notify('Cancelled', 'You clicked Cancel', 'info')
    end
end)

-- Auto-hide cursor when not needed
Citizen.CreateThread(function()
    while true do
        Citizen.Wait(500)
        
        if display then
            DisableControlAction(0, 1, true) -- Disable mouse look
            DisableControlAction(0, 2, true) -- Disable mouse look
            DisableControlAction(0, 24, true) -- Disable attack
            DisableControlAction(0, 257, true) -- Disable attack 2
            DisableControlAction(0, 25, true) -- Disable aim
            DisableControlAction(0, 263, true) -- Disable melee attack 1
        end
    end
end)

-- Resource cleanup
AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() == resourceName then
        ToggleUI(false)
    end
end)