-- GG UI Pack - FiveM Client Script
-- Modern UI Components for FiveM servers
-- Version: 1.0.0

local display = false
local currentTextUI = nil
local currentProgress = nil

-- 3D TextUI System
local active3DTextUIs = {}
local playerPed = nil
local playerCoords = vector3(0, 0, 0)

-- Resource startup
Citizen.CreateThread(function()
    SetNuiFocus(false, false)
    SendNUIMessage({
        type = 'READY',
        data = {}
    })
    
    -- Initialize player
    playerPed = PlayerPedId()
end)

-- Update player coordinates
Citizen.CreateThread(function()
    while true do
        Citizen.Wait(100)
        if playerPed and DoesEntityExist(playerPed) then
            playerCoords = GetEntityCoords(playerPed)
        end
    end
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

-- ========================================
-- 3D TEXTUI SYSTEM
-- ========================================

-- Create 3D TextUI
exports('Create3DTextUI', function(coords, displayDist, interactDist, enableKeyClick, keyNum, key, text, events)
    if not coords or not displayDist or not interactDist or not text then
        print("^1[GG-UI] Error: coords, displayDist, interactDist, and text are required for 3D TextUI^0")
        return nil
    end
    
    local id = #active3DTextUIs + 1
    local textUI = {
        id = id,
        coords = coords,
        displayDist = displayDist,
        interactDist = interactDist,
        enableKeyClick = enableKeyClick or false,
        keyNum = keyNum or 38,
        key = key or 'E',
        text = text,
        events = events or {},
        active = true,
        inRange = false,
        canInteract = false
    }
    
    active3DTextUIs[id] = textUI
    print("^2[GG-UI] 3D TextUI created with ID: " .. id .. "^0")
    return id
end)

-- Remove 3D TextUI
exports('Remove3DTextUI', function(id)
    if active3DTextUIs[id] then
        active3DTextUIs[id].active = false
        active3DTextUIs[id] = nil
        print("^2[GG-UI] 3D TextUI removed with ID: " .. id .. "^0")
        return true
    else
        print("^1[GG-UI] Error: 3D TextUI with ID " .. id .. " not found^0")
        return false
    end
end)

-- Update 3D TextUI
exports('Update3DTextUI', function(id, data)
    if active3DTextUIs[id] then
        for key, value in pairs(data) do
            if active3DTextUIs[id][key] ~= nil then
                active3DTextUIs[id][key] = value
            end
        end
        print("^2[GG-UI] 3D TextUI updated with ID: " .. id .. "^0")
        return true
    else
        print("^1[GG-UI] Error: 3D TextUI with ID " .. id .. " not found^0")
        return false
    end
end)

-- Get all active 3D TextUIs
exports('GetActive3DTextUIs', function()
    local active = {}
    for id, textUI in pairs(active3DTextUIs) do
        if textUI.active then
            table.insert(active, {id = id, data = textUI})
        end
    end
    return active
end)

-- Clear all 3D TextUIs
exports('ClearAll3DTextUIs', function()
    local count = #active3DTextUIs
    active3DTextUIs = {}
    print("^2[GG-UI] All 3D TextUIs cleared. Count: " .. count .. "^0")
    return count
end)

-- ========================================
-- NOTIFICATION SYSTEM
-- ========================================

-- Main notification function
exports('Notify', function(title, text, type, duration, position)
    if not title or not text then
        print("^1[GG-UI] Error: Title and text are required for notifications^0")
        return
    end
    
    SendNUIMessage({
        type = 'fivem:notify',
        data = {
            title = title or 'Notification',
            text = text or '',
            type = type or 'info',
            duration = duration or 5000,
            position = position or 'top-right'
        }
    })
end)

-- Quick notification functions
exports('NotifySuccess', function(title, text, duration, position)
    exports['gg-uipack']:Notify(title, text, 'success', duration, position)
end)

exports('NotifyError', function(title, text, duration, position)
    exports['gg-uipack']:Notify(title, text, 'error', duration, position)
end)

exports('NotifyInfo', function(title, text, duration, position)
    exports['gg-uipack']:Notify(title, text, 'info', duration, position)
end)

exports('NotifyWarning', function(title, text, duration, position)
    exports['gg-uipack']:Notify(title, text, 'warning', duration, position)
end)

-- ========================================
-- CONTEXT MENU SYSTEM
-- ========================================

-- Main context menu function
exports('ShowContextMenu', function(items, callback, position)
    if not items or #items == 0 then
        print("^1[GG-UI] Error: Items array is required for context menu^0")
        return
    end
    
    SendNUIMessage({
        type = 'fivem:context',
        data = {
            options = {
                items = items or {},
                position = position or 'center'
            },
            callback = callback
        }
    })
end)

-- Quick context menu functions
exports('ShowVehicleMenu', function()
    local items = {
        { icon = 'car', text = 'Enter Vehicle', action = 'enter_vehicle' },
        { icon = 'car', text = 'Lock/Unlock', action = 'toggle_lock' },
        { icon = 'car', text = 'Engine', action = 'toggle_engine' },
        { icon = 'x', text = 'Close', action = 'close' }
    }
    exports['gg-uipack']:ShowContextMenu(items)
end)

exports('ShowPlayerMenu', function()
    local items = {
        { icon = 'user', text = 'Player Info', action = 'player_info' },
        { icon = 'package', text = 'Inventory', action = 'inventory' },
        { icon = 'settings', text = 'Settings', action = 'settings' },
        { icon = 'x', text = 'Close', action = 'close' }
    }
    exports['gg-uipack']:ShowContextMenu(items)
end)

-- ========================================
-- TEXT UI SYSTEM
-- ========================================

-- Main Text UI function
exports('ShowTextUI', function(text, position, color, style)
    if not text then
        print("^1[GG-UI] Error: Text is required for Text UI^0")
        return
    end
    
    currentTextUI = {
        text = text,
        position = position or 'bottom-center',
        color = color or '#ffffff',
        style = style or 'default'
    }
    
    SendNUIMessage({
        type = 'fivem:textui',
        data = currentTextUI
    })
end)

-- Hide Text UI
exports('HideTextUI', function()
    currentTextUI = nil
    SendNUIMessage({
        type = 'fivem:textui-hide',
        data = {}
    })
end)

-- Quick Text UI functions
exports('ShowInteractionUI', function(text, key)
    local displayText = key and (text .. ' [' .. key .. ']') or text
    exports['gg-uipack']:ShowTextUI(displayText, 'bottom-center', '#00ff00', 'gaming')
end)

exports('ShowInfoUI', function(text)
    exports['gg-uipack']:ShowTextUI(text, 'center', '#ffffff', 'minimal')
end)

-- ========================================
-- PROGRESS BAR SYSTEM
-- ========================================

-- Main progress bar function
exports('ShowProgress', function(label, duration, color, style, callback)
    if not label or not duration then
        print("^1[GG-UI] Error: Label and duration are required for progress bar^0")
        return
    end
    
    currentProgress = {
        label = label,
        duration = duration,
        color = color or 'primary',
        style = style or 'horizontal'
    }
    
    SendNUIMessage({
        type = 'fivem:progress',
        data = currentProgress
    })
    
    -- Auto-hide after duration
    Citizen.SetTimeout(duration, function()
        if currentProgress then
            exports['gg-uipack']:HideProgress()
            if callback then callback() end
        end
    end)
end)

-- Hide progress bar
exports('HideProgress', function()
    currentProgress = nil
    SendNUIMessage({
        type = 'fivem:progress-hide',
        data = {}
    })
end)

-- Quick progress functions
exports('ShowLoadingProgress', function(label, duration)
    exports['gg-uipack']:ShowProgress(label, duration, 'primary', 'circular')
end)

exports('ShowActionProgress', function(label, duration)
    exports['gg-uipack']:ShowProgress(label, duration, 'info', 'horizontal')
end)

-- ========================================
-- ALERT DIALOG SYSTEM
-- ========================================

-- Main alert dialog function
exports('ShowAlert', function(title, text, buttons, callback)
    if not title or not text then
        print("^1[GG-UI] Error: Title and text are required for alert dialog^0")
        return
    end
    
    SendNUIMessage({
        type = 'fivem:alert',
        data = {
            title = title or 'Alert',
            text = text or '',
            buttons = buttons or {
                { text = 'OK', action = 'close' }
            },
            callback = callback
        }
    })
end)

-- Quick alert functions
exports('ShowConfirmDialog', function(title, text, callback)
    local buttons = {
        { text = 'Yes', action = 'confirm' },
        { text = 'No', action = 'cancel' }
    }
    exports['gg-uipack']:ShowAlert(title, text, buttons, callback)
end)

exports('ShowInfoDialog', function(title, text)
    local buttons = {
        { text = 'OK', action = 'close' }
    }
    exports['gg-uipack']:ShowAlert(title, text, buttons)
end)

-- ========================================
-- SETTINGS SYSTEM
-- ========================================

-- Open settings panel
exports('OpenSettings', function()
    SendNUIMessage({
        type = 'fivem:settings',
        data = {}
    })
end)

-- ========================================
-- UTILITY FUNCTIONS
-- ========================================

-- Check if any UI is currently displayed
exports('IsUIDisplayed', function()
    return display or currentTextUI or currentProgress
end)

-- Get current UI state
exports('GetUIState', function()
    return {
        display = display,
        textUI = currentTextUI,
        progress = currentProgress,
        active3DTextUIs = #active3DTextUIs
    }
end)

-- Clear all UI elements
exports('ClearAllUI', function()
    display = false
    currentTextUI = nil
    currentProgress = nil
    
    SetNuiFocus(false, false)
    SendNUIMessage({
        type = 'fivem:clear-all',
        data = {}
    })
end)

-- ========================================
-- 3D TEXTUI RENDERING AND INTERACTION
-- ========================================

-- Main 3D TextUI thread
Citizen.CreateThread(function()
    while true do
        Citizen.Wait(0)
        
        if #active3DTextUIs > 0 then
            for id, textUI in pairs(active3DTextUIs) do
                if textUI.active then
                    local distance = #(playerCoords - textUI.coords)
                    
                    -- Check if player is in display distance
                    if distance <= textUI.displayDist then
                        -- Draw 3D text when in display range
                        if distance <= textUI.interactDist then
                            -- Player is in interaction range
                            if not textUI.canInteract then
                                textUI.canInteract = true
                                -- Show 3D TextUI
                                SendNUIMessage({
                                    type = 'fivem:3dtextui',
                                    data = {
                                        text = textUI.text,
                                        key = textUI.key,
                                        position = 'bottom-center',
                                        color = '#00ff00',
                                        style = 'gaming'
                                    }
                                })
                            end
                            
                            -- Check for key press
                            if textUI.enableKeyClick and IsControlJustPressed(0, textUI.keyNum) then
                                -- Execute events
                                for _, event in ipairs(textUI.events) do
                                    if type(event) == 'function' then
                                        event()
                                    elseif type(event) == 'string' then
                                        ExecuteCommand(event)
                                    end
                                end
                                
                                -- Show notification
                                exports['gg-uipack']:NotifySuccess('Interaction', 'Action completed successfully')
                            end
                        else
                            -- Player is in display range but not interaction range
                            if textUI.canInteract then
                                textUI.canInteract = false
                                -- Hide 3D TextUI
                                SendNUIMessage({
                                    type = 'fivem:3dtextui:hide',
                                    data = {}
                                })
                            end
                            
                            -- Draw small indicator circle
                            DrawMarker(1, textUI.coords.x, textUI.coords.y, textUI.coords.z - 1.0, 
                                      0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 
                                      0.5, 0.5, 0.5, 255, 255, 255, 100, 
                                      false, true, 2, false, nil, nil, false)
                        end
                        
                        -- Draw 3D text
                        local onScreen, _x, _y = World3dToScreen2d(textUI.coords.x, textUI.coords.y, textUI.coords.z)
                        if onScreen then
                            SetTextScale(0.35, 0.35)
                            SetTextFont(4)
                            SetTextProportional(1)
                            SetTextColour(255, 255, 255, 215)
                            SetTextEntry("STRING")
                            SetTextCentre(1)
                            AddTextComponentString(textUI.text)
                            DrawText(_x, _y)
                            
                            -- Draw key indicator
                            if textUI.canInteract then
                                SetTextScale(0.25, 0.25)
                                SetTextFont(4)
                                SetTextProportional(1)
                                SetTextColour(0, 255, 0, 255)
                                SetTextEntry("STRING")
                                SetTextCentre(1)
                                AddTextComponentString("[" .. textUI.key .. "]")
                                DrawText(_x, _y + 0.025)
                            end
                        end
                    else
                        -- Player is out of range
                        if textUI.canInteract then
                            textUI.canInteract = false
                            SendNUIMessage({
                                type = 'fivem:3dtextui:hide',
                                data = {}
                            })
                        end
                    end
                end
            end
        end
    end
end)

-- ========================================
-- NUI CALLBACKS
-- ========================================

RegisterNUICallback('close', function(data, cb)
    ToggleUI(false)
    cb('ok')
end)

RegisterNUICallback('contextMenuAction', function(data, cb)
    if data.action and data.action ~= '' then
        TriggerEvent('gg-uipack:contextAction', data.action, data.data)
    end
    cb('ok')
end)

RegisterNUICallback('alertAction', function(data, cb)
    if data.action and data.action ~= '' then
        TriggerEvent('gg-uipack:alertAction', data.action, data.data)
    end
    cb('ok')
end)

RegisterNUICallback('progressComplete', function(data, cb)
    if currentProgress then
        TriggerEvent('gg-uipack:progressComplete', currentProgress)
        currentProgress = nil
    end
    cb('ok')
end)

RegisterNUICallback('3dtextuiAction', function(data, cb)
    -- Handle 3D TextUI actions
    if data.action and data.action ~= '' then
        TriggerEvent('gg-uipack:3dtextuiAction', data.action, data.data)
    end
    cb('ok')
end)

-- ========================================
-- CHAT COMMANDS FOR TESTING
-- ========================================

-- Open UI Pack Demo
RegisterCommand('ui', function()
    ToggleUI(true)
end, false)

-- 3D TextUI Test Commands
RegisterCommand('create3dtextui', function(source, args)
    local x = tonumber(args[1]) or 0.0
    local y = tonumber(args[2]) or 0.0
    local z = tonumber(args[3]) or 0.0
    local displayDist = tonumber(args[4]) or 5.0
    local interactDist = tonumber(args[5]) or 1.5
    local text = table.concat(args, ' ', 6) or 'Test 3D TextUI'
    
    local coords = vector3(x, y, z)
    local events = {
        function()
            exports['gg-uipack']:NotifySuccess('3D TextUI', 'Interaction successful!')
        end
    }
    
    local id = exports['gg-uipack']:Create3DTextUI(coords, displayDist, interactDist, true, 38, 'E', text, events)
    exports['gg-uipack']:NotifyInfo('3D TextUI Created', 'ID: ' .. id .. ' at coordinates: ' .. x .. ', ' .. y .. ', ' .. z)
end, false)

RegisterCommand('remove3dtextui', function(source, args)
    local id = tonumber(args[1])
    if id then
        local success = exports['gg-uipack']:Remove3DTextUI(id)
        if success then
            exports['gg-uipack']:NotifySuccess('3D TextUI Removed', 'ID: ' .. id)
        end
    else
        exports['gg-uipack']:NotifyError('Error', 'Please provide a valid ID')
    end
end, false)

RegisterCommand('list3dtextui', function()
    local active = exports['gg-uipack']:GetActive3DTextUIs()
    if #active > 0 then
        exports['gg-uipack']:NotifyInfo('Active 3D TextUIs', 'Count: ' .. #active)
        for _, item in ipairs(active) do
            print("^3[GG-UI] 3D TextUI ID: " .. item.id .. " - Text: " .. item.data.text .. "^0")
        end
    else
        exports['gg-uipack']:NotifyInfo('3D TextUIs', 'No active 3D TextUIs')
    end
end, false)

RegisterCommand('clear3dtextui', function()
    local count = exports['gg-uipack']:ClearAll3DTextUIs()
    exports['gg-uipack']:NotifySuccess('3D TextUIs Cleared', 'Removed ' .. count .. ' 3D TextUIs')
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
    exports['gg-uipack']:NotifySuccess('Success!', 'Operation completed successfully')
    
    Citizen.Wait(1500)
    exports['gg-uipack']:NotifyError('Error!', 'Something went wrong')
    
    Citizen.Wait(1500)
    exports['gg-uipack']:NotifyInfo('Information', 'Here is some useful info')
    
    Citizen.Wait(1500)
    exports['gg-uipack']:NotifyWarning('Warning', 'This is a warning message')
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

RegisterCommand('vehiclemenu', function()
    exports['gg-uipack']:ShowVehicleMenu()
end, false)

RegisterCommand('playermenu', function()
    exports['gg-uipack']:ShowPlayerMenu()
end, false)

-- Text UI Tests
RegisterCommand('textui', function(source, args)
    local text = table.concat(args, ' ') or 'Press [E] to interact'
    exports['gg-uipack']:ShowTextUI(text)
end, false)

RegisterCommand('hidetextui', function()
    exports['gg-uipack']:HideTextUI()
end, false)

RegisterCommand('interactionui', function(source, args)
    local text = table.concat(args, ' ') or 'Press E to interact'
    exports['gg-uipack']:ShowInteractionUI(text, 'E')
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
    exports['gg-uipack']:ShowLoadingProgress('Processing...', 3000)
    
    Citizen.Wait(4000)
    exports['gg-uipack']:ShowActionProgress('Success Operation', 3000)
    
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

RegisterCommand('confirm', function(source, args)
    local title = args[1] or 'Confirmation'
    local text = table.concat(args, ' ', 2) or 'Are you sure?'
    
    exports['gg-uipack']:ShowConfirmDialog(title, text, function(action)
        if action == 'confirm' then
            exports['gg-uipack']:NotifySuccess('Confirmed', 'Action confirmed!')
        else
            exports['gg-uipack']:NotifyInfo('Cancelled', 'Action cancelled.')
        end
    end)
end, false)

-- Settings Command
RegisterCommand('uisettings', function()
    exports['gg-uipack']:OpenSettings()
end, false)

-- Utility Commands
RegisterCommand('uistate', function()
    local state = exports['gg-uipack']:GetUIState()
    print("^3[GG-UI] Current UI State:^0")
    print("^3Display:^0 " .. tostring(state.display))
    print("^3TextUI:^0 " .. tostring(state.textUI ~= nil))
    print("^3Progress:^0 " .. tostring(state.progress ~= nil))
    print("^3Active 3D TextUIs:^0 " .. state.active3DTextUIs)
end, false)

RegisterCommand('clearui', function()
    exports['gg-uipack']:ClearAllUI()
    print("^2[GG-UI] All UI elements cleared^0")
end, false)

-- Comprehensive Test Command
RegisterCommand('uitest', function()
    -- Show notification
    exports['gg-uipack']:NotifyInfo('UI Test Started', 'Testing all UI components')
    
    Citizen.Wait(2000)
    
    -- Show text UI
    exports['gg-uipack']:ShowTextUI('Press [E] to continue test')
    
    Citizen.Wait(3000)
    
    -- Hide text UI and show progress
    exports['gg-uipack']:HideTextUI()
    exports['gg-uipack']:ShowProgress('Running tests...', 4000, 'primary')
    
    Citizen.Wait(5000)
    
    -- Show success notification
    exports['gg-uipack']:NotifySuccess('Test Complete', 'All UI components tested successfully!')
end, false)

-- ========================================
-- EVENT HANDLERS
-- ========================================

RegisterNetEvent('gg-uipack:contextAction')
AddEventHandler('gg-uipack:contextAction', function(action, data)
    if action == 'vehicle_menu' then
        exports['gg-uipack']:NotifyInfo('Vehicle Menu', 'Vehicle menu would open here')
    elseif action == 'player_menu' then
        exports['gg-uipack']:NotifyInfo('Player Menu', 'Player menu would open here')
    elseif action == 'inventory' then
        exports['gg-uipack']:NotifyInfo('Inventory', 'Inventory would open here')
    elseif action == 'settings' then
        exports['gg-uipack']:OpenSettings()
    elseif action == 'enter_vehicle' then
        exports['gg-uipack']:NotifySuccess('Vehicle', 'Entering vehicle...')
    elseif action == 'toggle_lock' then
        exports['gg-uipack']:NotifyInfo('Vehicle', 'Toggling vehicle lock...')
    elseif action == 'toggle_engine' then
        exports['gg-uipack']:NotifyInfo('Vehicle', 'Toggling engine...')
    elseif action == 'player_info' then
        exports['gg-uipack']:NotifyInfo('Player', 'Showing player information...')
    end
end)

RegisterNetEvent('gg-uipack:alertAction')
AddEventHandler('gg-uipack:alertAction', function(action, data)
    if action == 'confirm' then
        exports['gg-uipack']:NotifySuccess('Confirmed', 'You clicked OK')
    elseif action == 'cancel' then
        exports['gg-uipack']:NotifyInfo('Cancelled', 'You clicked Cancel')
    end
end)

RegisterNetEvent('gg-uipack:progressComplete')
AddEventHandler('gg-uipack:progressComplete', function(progressData)
    exports['gg-uipack']:NotifySuccess('Complete', progressData.label .. ' completed!')
end)

RegisterNetEvent('gg-uipack:3dtextuiAction')
AddEventHandler('gg-uipack:3dtextuiAction', function(action, data)
    if action == 'close' then
        exports['gg-uipack']:HideTextUI()
    end
end)

-- ========================================
-- AUTO-HIDE CURSOR AND CONTROLS
-- ========================================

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

-- ========================================
-- RESOURCE CLEANUP
-- ========================================

AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() == resourceName then
        exports['gg-uipack']:ClearAllUI()
        exports['gg-uipack']:ClearAll3DTextUIs()
    end
end)

-- ========================================
-- EXPORT SUMMARY
-- ========================================

-- 3D TextUI Functions:
-- exports['gg-uipack']:Create3DTextUI(coords, displayDist, interactDist, enableKeyClick, keyNum, key, text, events)
-- exports['gg-uipack']:Remove3DTextUI(id)
-- exports['gg-uipack']:Update3DTextUI(id, data)
-- exports['gg-uipack']:GetActive3DTextUIs()
-- exports['gg-uipack']:ClearAll3DTextUIs()

-- Main Functions:
-- exports['gg-uipack']:Notify(title, text, type, duration, position)
-- exports['gg-uipack']:ShowContextMenu(items, callback, position)
-- exports['gg-uipack']:ShowTextUI(text, position, color, style)
-- exports['gg-uipack']:ShowProgress(label, duration, color, style, callback)
-- exports['gg-uipack']:ShowAlert(title, text, buttons, callback)

-- Quick Functions:
-- exports['gg-uipack']:NotifySuccess(title, text, duration, position)
-- exports['gg-uipack']:NotifyError(title, text, duration, position)
-- exports['gg-uipack']:NotifyInfo(title, text, duration, position)
-- exports['gg-uipack']:NotifyWarning(title, text, duration, position)
-- exports['gg-uipack']:ShowVehicleMenu()
-- exports['gg-uipack']:ShowPlayerMenu()
-- exports['gg-uipack']:ShowInteractionUI(text, key)
-- exports['gg-uipack']:ShowConfirmDialog(title, text, callback)
-- exports['gg-uipack']:ShowLoadingProgress(label, duration)
-- exports['gg-uipack']:ShowActionProgress(label, duration)

-- Utility Functions:
-- exports['gg-uipack']:IsUIDisplayed()
-- exports['gg-uipack']:GetUIState()
-- exports['gg-uipack']:ClearAllUI()
-- exports['gg-uipack']:OpenSettings()

-- ========================================
-- LEGACY SUPPORT
-- ========================================

-- Legacy SetDisplay function
exports('SetDisplay', function(show)
    ToggleUI(show)
end)
