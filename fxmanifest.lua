fx_version 'cerulean'
game 'gta5'

author 'GG Development Team'
description 'Modern UI Pack for FiveM - React & TailwindCSS based UI components'
version '1.0.0'

client_scripts {
    'client.lua'
}

ui_page 'client/index.html'

files {
    'client/index.html',
    'client/dist/**/*',
    'client/src/**/*'
}

exports {
    'Notify',
    'ShowContextMenu',
    'ShowTextUI',
    'HideTextUI',
    'ShowProgress',
    'ShowAlert',
    'OpenSettings',
    'SetDisplay'
}

-- Ensure resource loads properly
dependency 'yarn'
dependency 'nodejs'

-- Resource info
repository 'https://github.com/yourusername/gg-uipack'
issues 'https://github.com/yourusername/gg-uipack/issues'

-- Build info for development
build_commands {
    'npm install',
    'npm run build'
}

-- Production ready
server_only false
client_only true