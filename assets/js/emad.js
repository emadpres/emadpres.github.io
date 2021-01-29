$("img.email-domain").click(function() {
    gtag('event', 'email-domain-click');
    console.log("<EVENT> Tracking email-domain-click!")
});


$("a").click(function() {
    console.log("<EVENT> Tracking outbound click!")

    // Method suggested by Google (https://support.google.com/analytics/answer/7478520)
    gtag('event', 'click', {
        'event_category': 'outbound',
        'event_label': $(this).attr("href"),
        'transport_type': 'beacon',
        // 'event_callback': function(){document.location = url;}
    });
});


$("a.ai-google-scholar").click(function() {
    gtag('event', 'outbound-google-scholar', {'page_title': $(document).attr('title')});
    console.log("<EVENT> Tracking google-scholar!")

    console.log($(this).attr("href"));

    // Alternative method suggested by Google (https://support.google.com/analytics/answer/7478520)
    gtag('event', 'click', {
        'event_category': 'outbound',
        'event_label': $(this).attr("href"),
        'transport_type': 'beacon',
        // 'event_callback': function(){document.location = url;}
    });
});

$("a.ai-dblp").click(function() {
    gtag('event', 'outbound-dblp', {'page_title': $(document).attr('title')});
    console.log("<EVENT> Tracking outbound-dblp!")

    // Alternative method suggested by Google (https://support.google.com/analytics/answer/7478520)
    gtag('event', 'click', {
        'event_category': 'outbound',
        'event_label': $(this).attr("href"),
        'transport_type': 'beacon',
        // 'event_callback': function(){document.location = url;}
    });
});

$("a.fa-github").click(function() {
    gtag('event', 'outbound-github', {'page_title': $(document).attr('title')});
    console.log("<EVENT> Tracking outbound-github!")

    // Alternative method suggested by Google (https://support.google.com/analytics/answer/7478520)
    gtag('event', 'click', {
        'event_category': 'outbound',
        'event_label': $(this).attr("href"),
        'transport_type': 'beacon',
        // 'event_callback': function(){document.location = url;}
    });
});

$("a.fa-linkedin").click(function() {
    gtag('event', 'outbound-linkedin', {'page_title': $(document).attr('title')});
    console.log("<EVENT> Tracking outbound-linkedin!")

    // Alternative method suggested by Google (https://support.google.com/analytics/answer/7478520)
    gtag('event', 'click', {
        'event_category': 'outbound',
        'event_label': $(this).attr("href"),
        'transport_type': 'beacon',
        // 'event_callback': function(){document.location = url;}
    });
});

$("a.fa-twitter").click(function() {
    gtag('event', 'outbound-twitter', {'page_title': $(document).attr('title')});
    console.log("<EVENT> Tracking outbound-twitter!")

    // Alternative method suggested by Google (https://support.google.com/analytics/answer/7478520)
    gtag('event', 'click', {
        'event_category': 'outbound',
        'event_label': $(this).attr("href"),
        'transport_type': 'beacon',
        // 'event_callback': function(){document.location = url;}
    });
});