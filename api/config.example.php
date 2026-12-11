<?php
/**
 * Local OpenRouter configuration for DirectAdmin PHP hosting.
 * Copy this file to `config.local.php` on the server and fill in your key.
 * NEVER commit `config.local.php` to Git.
 */
return [
    // Primary provider: DeepSeek
    'DEEPSEEK_API_KEY' => 'YOUR_DEEPSEEK_API_KEY',
    'DEEPSEEK_MODEL' => 'deepseek-chat',

    // Fallback provider: OpenRouter
    'OPENROUTER_API_KEY' => 'YOUR_OPENROUTER_API_KEY',
    'OPENROUTER_MODEL' => 'openrouter/free',
];
