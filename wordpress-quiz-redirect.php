<?php
/*
Template Name: Quiz Redirect
*/

// Get the quiz URL (you can set this as a custom field or hardcode it)
$quiz_url = get_field('quiz_url') ?: 'YOUR_REPLIT_URL_HERE';

// If you want to track analytics before redirect, do it here
// Example: track page view, add UTM parameters, etc.

// Add any tracking parameters
$quiz_url_with_params = add_query_arg(array(
    'source' => 'wordpress',
    'ref' => get_permalink(),
    'utm_source' => 'viralprofits_wp',
    'utm_medium' => 'website',
    'utm_campaign' => 'youtube_quiz'
), $quiz_url);

// Redirect to quiz
wp_redirect($quiz_url_with_params, 302);
exit;
?>