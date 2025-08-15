fx_version 'cerulean'
game 'gta5'

author 'GG Development Team'
description 'Modern UI Pack for FiveM - React & TailwindCSS based UI components with 3D TextUI support'
version '1.0.0'

client_scripts {
    'client.lua'
}

ui_page 'client/dist/index.html'

files {
    'client/dist/index.html',
    'client/dist/assets/**/*'
}

exports {
    -- 3D TextUI System
    'Create3DTextUI',
    'Remove3DTextUI',
    'Update3DTextUI',
    'GetActive3DTextUIs',
    'ClearAll3DTextUIs',
    
    -- Notification System
    'Notify',
    'NotifySuccess',
    'NotifyError',
    'NotifyInfo',
    'NotifyWarning',
    
    -- Context Menu System
    'ShowContextMenu',
    'ShowVehicleMenu',
    'ShowPlayerMenu',
    
    -- Text UI System
    'ShowTextUI',
    'HideTextUI',
    'ShowInteractionUI',
    'ShowInfoUI',
    
    -- Progress Bar System
    'ShowProgress',
    'HideProgress',
    'ShowLoadingProgress',
    'ShowActionProgress',
    
    -- Alert Dialog System
    'ShowAlert',
    'ShowConfirmDialog',
    'ShowInfoDialog',
    
    -- Settings System
    'OpenSettings',
    
    -- Utility Functions
    'IsUIDisplayed',
    'GetUIState',
    'ClearAllUI',
    
    -- Legacy Support
    'SetDisplay'
}

-- Resource info
repository 'https://github.com/yourusername/gg-uipack'
issues 'https://github.com/yourusername/gg-uipack/issues'

-- Production ready
server_only false
client_only true

