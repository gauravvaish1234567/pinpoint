var config = {
    paths: {
        slick: 'Pinpoint_CarouselManager/js/slick',
        pinpointcarousel: 'Pinpoint_CarouselManager/js/pinpoint_carousel'
    },
    map: {
        '*': {
            pinpointcarousel:           'Pinpoint_CarouselManager/js/pinpoint_carousel',
        }
    },
    shim: {
        slick: {
            deps: ['jquery']
        },
        pinpointcarousel: {
            deps: ['jquery', 'slick']
        }
    }
};
