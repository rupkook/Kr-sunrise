$(function () {

    // ==========================================
    // Our Business Accordion Toggle (Hover)
    // ==========================================
    $(document).on('mouseenter', '.business-accordion .business-card', function () {
        var $this = $(this);
        if (!$this.hasClass('active')) {
            // Remove active from all cards
            $('.business-accordion .business-card').removeClass('active');
            // Add active to hovered card
            $this.addClass('active');
        }
    });

    // ==========================================
    // Scroll Reveal Animation (Chairman Section)
    // ==========================================
    var observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    var observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                $(entry.target).removeClass('opacity-0 translate-y-10').addClass('opacity-100 translate-y-0');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    $('.chairman-img-wrapper, .chairman-content-wrapper').each(function() {
        observer.observe(this);
    });

    // ==========================================
    // Footer: Scroll Reveal for Nav Links & Socials
    // ==========================================
    var footerObserver = new IntersectionObserver(function(entries, obs) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var $footer = $(entry.target);

                // Stagger footer nav links
                $footer.find('.footer-nav-link').each(function(i) {
                    var $el = $(this);
                    setTimeout(function() {
                        $el.addClass('footer-visible');
                    }, i * 80);
                });

                // Stagger social icons after nav links
                $footer.find('.footer-social-btn').each(function(i) {
                    var $el = $(this);
                    setTimeout(function() {
                        $el.addClass('footer-visible');
                    }, 400 + i * 100);
                });

                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    if ($('#site-footer').length) {
        footerObserver.observe(document.getElementById('site-footer'));
    }

    // ==========================================
    // Footer: Newsletter Subscribe
    // ==========================================
    $('#footer-subscribe-btn').on('click', function(e) {
        e.preventDefault();
        var email = $('#footer-email-input').val().trim();
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            $('#footer-email-input').addClass('placeholder-red-400').attr('placeholder', 'Please enter your email');
            setTimeout(function() {
                $('#footer-email-input').removeClass('placeholder-red-400').attr('placeholder', 'Enter Your Email');
            }, 2000);
            return;
        }

        if (!emailRegex.test(email)) {
            $('#footer-email-input').addClass('placeholder-red-400').val('').attr('placeholder', 'Invalid email address');
            setTimeout(function() {
                $('#footer-email-input').removeClass('placeholder-red-400').attr('placeholder', 'Enter Your Email');
            }, 2000);
            return;
        }

        // Success
        $('#footer-email-input').val('').attr('placeholder', 'Enter Your Email');
        $('#footer-toast').css('opacity', '1');
        setTimeout(function() {
            $('#footer-toast').css('opacity', '0');
        }, 3000);
    });

    // Allow pressing Enter in email field
    $('#footer-email-input').on('keydown', function(e) {
        if (e.key === 'Enter') {
            $('#footer-subscribe-btn').trigger('click');
        }
    });

    // ==========================================
    // Mobile Menu Toggle
    // ==========================================
    var $mobileMenuOverlay = $('#mobile-menu-overlay');
    var $mobileMenu = $('#mobile-menu');

    function openMobileMenu() {
        $mobileMenuOverlay.removeClass('hidden');
        // Small delay to allow display block to take effect before opacity transition
        setTimeout(function() {
            $mobileMenuOverlay.removeClass('opacity-0').addClass('opacity-100');
            $mobileMenu.removeClass('translate-x-full').addClass('translate-x-0');
        }, 10);
        $('body').addClass('overflow-hidden');
    }

    function closeMobileMenu() {
        $mobileMenuOverlay.removeClass('opacity-100').addClass('opacity-0');
        $mobileMenu.removeClass('translate-x-0').addClass('translate-x-full');
        
        setTimeout(function() {
            $mobileMenuOverlay.addClass('hidden');
        }, 300); // match duration-300
        $('body').removeClass('overflow-hidden');
    }

    $('#mobile-menu-btn').on('click', openMobileMenu);
    $('#close-mobile-menu').on('click', closeMobileMenu);
    $mobileMenuOverlay.on('click', closeMobileMenu);

    // ==========================================
    // Sticky Header on Scroll
    // ==========================================
    $(window).on('scroll', function() {
        var $header = $('#main-header');
        if ($(window).scrollTop() > 50) {
            $header.addClass('bg-[#E5EAEE]/90 backdrop-blur-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-b border-white/60 py-[16px]').removeClass('py-[32px]');
        } else {
            $header.removeClass('bg-[#E5EAEE]/90 backdrop-blur-lg shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-b border-white/60 py-[16px]').addClass('py-[32px]');
        }
    });

    // ==========================================
    // Active Catalog: Category Filter Toggle
    // ==========================================
    $(document).on('click', '.cat-link', function (e) {
        e.preventDefault();
        var $this = $(this);
        if ($this.hasClass('active')) return;

        // Remove active from all
        $('.cat-link').removeClass('active bg-[#E1EEF5] text-[#23A0E5] font-bold')
            .addClass('text-gray-500 font-semibold');

        // Add active to clicked
        $this.addClass('active bg-[#E1EEF5] text-[#23A0E5] font-bold')
            .removeClass('text-gray-500 font-semibold');
    });

    // ==========================================
    // Active Catalog: Quality Grade Checkbox
    // ==========================================
    $(document).on('change', '.quality-checkbox', function () {
        var $label = $(this).closest('label').find('.quality-label');
        if ($(this).is(':checked')) {
            $label.addClass('font-bold text-gray-700').removeClass('text-gray-500');
        } else {
            $label.removeClass('font-bold text-gray-700').addClass('text-gray-500');
        }
    });

    // ==========================================
    // Active Catalog: Grid / List View Toggle
    // ==========================================
    $(document).on('click', '.view-toggle-btn', function () {
        var $this = $(this);
        if ($this.hasClass('active')) return;

        // Reset all toggles
        $('.view-toggle-btn')
            .removeClass('active border-[#7BB5D3] bg-[#E1EEF5] text-[#23A0E5]')
            .addClass('border-gray-200 bg-white text-gray-400');

        // Activate clicked
        $this.addClass('active border-[#7BB5D3] bg-[#E1EEF5] text-[#23A0E5]')
            .removeClass('border-gray-200 bg-white text-gray-400');

        var view = $this.data('view');
        var $grid = $('#product-grid');

        if (view === 'list') {
            $grid.removeClass('grid-cols-1 md:grid-cols-2 xl:grid-cols-3')
                .addClass('grid-cols-1');
            $grid.find('.product-card').each(function () {
                $(this).addClass('catalog-list-card').find('.relative').first()
                    .removeClass('h-[220px]').addClass('h-[160px] md:h-[200px]');
            });
        } else {
            $grid.removeClass('grid-cols-1')
                .addClass('grid-cols-1 md:grid-cols-2 xl:grid-cols-3');
            $grid.find('.product-card').each(function () {
                $(this).removeClass('catalog-list-card').find('.relative').first()
                    .removeClass('h-[160px] md:h-[200px]').addClass('h-[220px]');
            });
        }
    });

    // ==========================================
    // Active Catalog: Pagination Click
    // ==========================================
    $(document).on('click', '.catalog-pagination .page-link', function (e) {
        e.preventDefault();
        var $this = $(this);
        if ($this.hasClass('active')) return;

        // Reset all
        $('.catalog-pagination .page-link')
            .removeClass('active bg-[#0B425B] text-white shadow-[0_4px_12px_rgba(11,66,91,0.2)]')
            .addClass('bg-white text-gray-500');

        // Activate clicked
        $this.addClass('active bg-[#0B425B] text-white shadow-[0_4px_12px_rgba(11,66,91,0.2)]')
            .removeClass('bg-white text-gray-500');

        // Re-animate cards
        $('.product-card').removeClass('catalog-visible');
        setTimeout(function () {
            $('.product-card').each(function (i) {
                var $card = $(this);
                setTimeout(function () {
                    $card.addClass('catalog-visible');
                }, i * 80);
            });
        }, 100);
    });

    // ==========================================
    // Active Catalog: Add to Cart Button
    // ==========================================
    $(document).on('click', '.add-to-cart-btn', function () {
        var $btn = $(this);
        var originalText = $btn.html();

        $btn.html('<i class="fa-solid fa-check"></i> Added!');
        $btn.addClass('bg-[#23A0E5] text-white').removeClass('bg-[#E6F3FA] text-[#23A0E5]');

        setTimeout(function () {
            $btn.html(originalText);
            $btn.removeClass('bg-[#23A0E5] text-white').addClass('bg-[#E6F3FA] text-[#23A0E5]');
        }, 1500);
    });

    // ==========================================
    // Active Catalog: Reset Filters
    // ==========================================
    $(document).on('click', '#reset-filters-btn', function () {
        // Reset categories
        $('.cat-link').removeClass('active bg-[#E1EEF5] text-[#23A0E5] font-bold')
            .addClass('text-gray-500 font-semibold');
        $('.cat-link').first()
            .addClass('active bg-[#E1EEF5] text-[#23A0E5] font-bold')
            .removeClass('text-gray-500 font-semibold');

        // Reset checkboxes
        $('.quality-checkbox').prop('checked', false).trigger('change');

        // Quick button feedback
        var $btn = $(this);
        $btn.text('Filters Reset!');
        setTimeout(function () {
            $btn.text('Reset Filters');
        }, 1200);
    });

    // ==========================================
    // Active Catalog: Scroll Reveal for Cards
    // ==========================================
    if ($('#active-catalog').length) {
        var catalogObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var $section = $(entry.target);
                    $section.find('.product-card').each(function (i) {
                        var $card = $(this);
                        setTimeout(function () {
                            $card.addClass('catalog-visible');
                        }, i * 100);
                    });
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        catalogObserver.observe(document.getElementById('active-catalog'));
    }

    // ==========================================
    // Curated Portfolios: Scroll Reveal
    // ==========================================
    if ($('#curated-portfolios').length) {
        var portfolioObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    $(entry.target).find('.portfolio-card').each(function (i) {
                        var $card = $(this);
                        setTimeout(function () {
                            $card.addClass('portfolio-visible');
                        }, i * 150);
                    });
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        portfolioObserver.observe(document.getElementById('curated-portfolios'));
    }

    // ==========================================
    // Procurement Journey: Scroll Reveal
    // ==========================================
    if ($('#procurement-journey').length) {
        var journeyObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var $section = $(entry.target);
                    // Reveal steps with delay
                    $section.find('.journey-step').each(function (i) {
                        var $el = $(this);
                        setTimeout(function () {
                            $el.removeClass('opacity-0 translate-y-8').addClass('opacity-100 translate-y-0');
                        }, i * 200);
                    });
                    
                    // Reveal button
                    setTimeout(function() {
                        $section.find('.journey-btn').removeClass('opacity-0 translate-y-8').addClass('opacity-100 translate-y-0');
                    }, 600);
                    
                    // Reveal image
                    setTimeout(function() {
                        $section.find('.journey-img').removeClass('opacity-0 translate-x-12').addClass('opacity-100 translate-x-0');
                    }, 300);

                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        journeyObserver.observe(document.getElementById('procurement-journey'));
    }

});
