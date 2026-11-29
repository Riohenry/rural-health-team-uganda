AOS.init({
    duration: 680,
    once: true,
    offset: 55
});

/* NAVBAR SCROLL & ACTIVE LINK  */
window.addEventListener('scroll', function() {
    document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
    document.getElementById('btt').classList.toggle('show', window.scrollY > 300);
    document.querySelectorAll('section[id]').forEach(function(sec) {
        var top = sec.offsetTop - 110,
            bot = top + sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bot) {
            document.querySelectorAll('.nav-link').forEach(function(l) {
                l.classList.remove('active');
            });
            var lnk = document.querySelector('.nav-link[href="#' + sec.id + '"]');
            if (lnk) lnk.classList.add('active');
        }
    });
});

/*  SMOOTH SCROLL + MOBILE NAV CLOSE  */
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (this.hasAttribute('data-donation-open')) return;
        if (href === '#') return;
        var t = document.querySelector(href);
        if (t) {
            e.preventDefault();
            // Close Bootstrap mobile navbar if open
            var navCollapse = document.getElementById('navmenu');
            if (navCollapse && navCollapse.classList.contains('show')) {
                var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                } else {
                    navCollapse.classList.remove('show');
                }
            }
            // Scroll after slight delay to let navbar close
            setTimeout(function() {
                window.scrollTo({
                    top: t.offsetTop - 78,
                    behavior: 'smooth'
                });
            }, 50);
        }
    });
});


var searchOv = document.getElementById('searchOv');

document.getElementById('navSearchBtn').addEventListener('click', function() {
    searchOv.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(function() {
        document.getElementById('searchInput').focus();
    }, 220);
});

document.getElementById('searchClose').addEventListener('click', closeSearch);

// Close when clicking backdrop
searchOv.addEventListener('click', function(e) {
    if (e.target === searchOv) closeSearch();
});

function closeSearch() {
    searchOv.classList.remove('open');
    document.body.style.overflow = '';
}

// Category buttons inside search box
document.querySelectorAll('.sovcat').forEach(function(btn) {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.sovcat').forEach(function(b) {
            b.classList.remove('active');
        });
        this.classList.add('active');
        var f = this.getAttribute('data-cat');
        closeSearch();
        setTimeout(function() {
            filterMenu(f);
            document.getElementById('menu').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 300);
    });
});

// Trending tags fill the search input
document.querySelectorAll('.sovtrend .ttag').forEach(function(t) {
    t.addEventListener('click', function() {
        document.getElementById('searchInput').value = this.textContent.trim();
        document.getElementById('searchInput').focus();
    });
});


$(document).ready(function() {
	$('.magnific_popup').magnificPopup({
	  disableOn: 700,
	  type: 'iframe',
	  mainClass: 'mfp-fade',
	  removalDelay: 160,
	  preloader: false,
	  fixedContentPos: false,
	  disableOn: 300
	});	
});


function filterMenu(cat) {
    // sync filter buttons
    document.querySelectorAll('.filtbtn').forEach(function(b) {
        b.classList.toggle('active', b.getAttribute('data-f') === cat);
    });
    // sync category cards
    document.querySelectorAll('.catcard').forEach(function(c) {
        c.classList.toggle('active', c.getAttribute('data-filter') === cat);
    });
    // show/hide menu cards
    document.querySelectorAll('.mwrap').forEach(function(w) {
        var c = w.getAttribute('data-c');
        if (cat === 'all' || c === cat) {
            w.classList.remove('gone');
            w.style.opacity = '0';
            w.style.transform = 'translateY(16px)';
            setTimeout(function() {
                w.style.transition = 'opacity .38s,transform .38s';
                w.style.opacity = '1';
                w.style.transform = 'translateY(0)';
            }, 60);
        } else {
            w.classList.add('gone');
        }
    });
}

// Filter buttons
document.querySelectorAll('.filtbtn').forEach(function(btn) {
    btn.addEventListener('click', function() {
        filterMenu(this.getAttribute('data-f'));
    });
});

// Category section cards â†’ scroll + filter
document.querySelectorAll('.catcard').forEach(function(card) {
    card.addEventListener('click', function() {
        var f = this.getAttribute('data-filter');
        window.scrollTo({
            top: document.getElementById('menu').offsetTop - 80,
            behavior: 'smooth'
        });
        setTimeout(function() {
            filterMenu(f);
        }, 480);
    });
});


var menuPop = document.getElementById('menuPop');
var activeProgramCard = null;

function openMenuPop(card) {
    activeProgramCard = card;
    var title = card.getAttribute('data-title');
    var cat = card.getAttribute('data-cat');
    var desc = card.getAttribute('data-desc');

    document.getElementById('mpImg').setAttribute('src', card.getAttribute('data-detail-img'));
    document.getElementById('mpImg').setAttribute('alt', title);
    document.getElementById('mpCat').textContent = cat;
    document.getElementById('mpTitle').textContent = title;
    document.getElementById('mpDesc').textContent = desc;

    menuPop.classList.add('open');
    document.body.style.overflow = 'hidden';
}

document.querySelectorAll('.mcard').forEach(function(card) {
    card.addEventListener('click', function() {
        openMenuPop(this);
    });
    card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openMenuPop(this);
        }
    });
});

document.getElementById('mpClose').addEventListener('click', closeMenuPop);
menuPop.addEventListener('click', function(e) {
    if (e.target === this) closeMenuPop();
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && menuPop.classList.contains('open')) closeMenuPop();
});

function closeMenuPop() {
    menuPop.classList.remove('open');
    document.body.style.overflow = '';
    if (activeProgramCard) activeProgramCard.focus();
    activeProgramCard = null;
}

var donationDialog = document.getElementById('donationDialog');
var donationReturnFocus = null;

function openDonationDialog(program, trigger) {
    donationReturnFocus = trigger;
    if (menuPop.classList.contains('open')) {
        if (menuPop.contains(trigger)) donationReturnFocus = activeProgramCard;
        closeMenuPop();
    }

    document.getElementById('donationProgram').textContent =
        program ? 'Your gift can support: ' + program : '';
    document.getElementById('demoDonationForm').reset();
    document.getElementById('demoPaymentStatus').textContent = '';
    document.getElementById('demoPaymentStatus').classList.remove('visible');
    document.getElementById('donationCopyStatus').textContent = '';
    donationDialog.classList.add('open');
    document.body.style.overflow = 'hidden';
    donationDialog.focus();
    document.querySelector('.donation-box').scrollTop = 0;
}

function closeDonationDialog() {
    donationDialog.classList.remove('open');
    document.body.style.overflow = '';
    if (donationReturnFocus && document.body.contains(donationReturnFocus)) {
        donationReturnFocus.focus();
    }
    donationReturnFocus = null;
}

document.querySelectorAll('[data-donation-open]').forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        var navCollapse = document.getElementById('navmenu');
        if (navCollapse && navCollapse.classList.contains('show')) {
            var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            } else {
                navCollapse.classList.remove('show');
            }
        }
        var program = this.id === 'mpDonate' && activeProgramCard ?
            activeProgramCard.getAttribute('data-title') : '';
        openDonationDialog(program, this);
    });
});

document.getElementById('donationClose').addEventListener('click', closeDonationDialog);
donationDialog.addEventListener('click', function(e) {
    if (e.target === donationDialog) closeDonationDialog();
});

var demoDonationForm = document.getElementById('demoDonationForm');
var demoPaymentStatus = document.getElementById('demoPaymentStatus');

demoDonationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var formData = new FormData(demoDonationForm);
    var amount = Number(formData.get('amount'));
    var network = formData.get('donationNetwork');
    demoPaymentStatus.textContent = 'Demo only: ' + network + ' selected for UGX ' +
        amount.toLocaleString('en-UG') +
        '. No payment was made. This site is not connected to a payment provider.';
    demoPaymentStatus.classList.add('visible');
});

demoDonationForm.addEventListener('input', function() {
    demoPaymentStatus.textContent = '';
    demoPaymentStatus.classList.remove('visible');
});

document.getElementById('copyDonationNumber').addEventListener('click', function() {
    var numberInput = document.getElementById('donationNumber');
    var status = document.getElementById('donationCopyStatus');
    numberInput.focus();
    numberInput.select();

    if (!navigator.clipboard || !window.isSecureContext) {
        status.textContent = 'Number selected. Copy it using your device controls.';
        return;
    }

    navigator.clipboard.writeText(numberInput.value).then(function() {
        status.textContent = 'MTN number copied.';
    }).catch(function() {
        status.textContent = 'Copy failed. Select and copy the number above.';
    });
});

var contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var formData = new FormData(contactForm);
        var subject = formData.get('subject');
        var message = [
            'Name: ' + formData.get('name'),
            'Email: ' + formData.get('email'),
            'Phone: ' + (formData.get('phone') || 'Not provided'),
            '',
            formData.get('message')
        ].join('\n');
        window.location.href = 'mailto:ruralhealthteam141@gmail.com?subject=' +
            encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
    });
}


var galPop = document.getElementById('galPop');
var galData = [];
var galIdx = 0;

document.querySelectorAll('.gitem').forEach(function(item) {
    galData.push({
        img: item.getAttribute('data-gimg'),
        title: item.getAttribute('data-gtitle'),
        desc: item.getAttribute('data-gdesc')
    });
    item.addEventListener('click', function() {
        openGal(parseInt(this.getAttribute('data-gi')));
    });
});

function openGal(i) {
    galIdx = i;
    var g = galData[i];
    document.getElementById('gpImg').setAttribute('src', g.img);
    document.getElementById('gpTitle').textContent = g.title;
    document.getElementById('gpDesc').innerHTML = g.desc;
    galPop.classList.add('open');
    document.body.style.overflow = 'hidden';
}

document.getElementById('gpClose').addEventListener('click', closeGal);
galPop.addEventListener('click', function(e) {
    if (e.target === this) closeGal();
});

function closeGal() {
    galPop.classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('gpPrev').addEventListener('click', function() {
    openGal((galIdx - 1 + galData.length) % galData.length);
});
document.getElementById('gpNext').addEventListener('click', function() {
    openGal((galIdx + 1) % galData.length);
});

/* NGO hero carousel */
(function() {
    var slider = document.querySelector('.ngo-slider');
    if (!slider) return;

    var slides = Array.prototype.slice.call(slider.querySelectorAll('.ngo-slide'));
    var dots = Array.prototype.slice.call(slider.querySelectorAll('.ngo-dots button'));
    var current = 0;
    var timer;

    function showSlide(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach(function(slide, i) {
            slide.classList.toggle('active', i === current);
        });
        dots.forEach(function(dot, i) {
            dot.classList.toggle('active', i === current);
        });
    }

    function restartTimer() {
        clearInterval(timer);
        timer = setInterval(function() {
            showSlide(current + 1);
        }, 6000);
    }

    slider.querySelector('.ngo-prev').addEventListener('click', function() {
        showSlide(current - 1);
        restartTimer();
    });
    slider.querySelector('.ngo-next').addEventListener('click', function() {
        showSlide(current + 1);
        restartTimer();
    });
    dots.forEach(function(dot, i) {
        dot.addEventListener('click', function() {
            showSlide(i);
            restartTimer();
        });
    });

    var startX = 0;
    slider.addEventListener('touchstart', function(e) {
        startX = e.changedTouches[0].screenX;
    }, { passive: true });
    slider.addEventListener('touchend', function(e) {
        var endX = e.changedTouches[0].screenX;
        if (Math.abs(endX - startX) > 50) {
            showSlide(endX < startX ? current + 1 : current - 1);
            restartTimer();
        }
    }, { passive: true });

    restartTimer();
})();

/*  ESC key closes everything */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeDonationDialog();
        closeSearch();
        closeMenuPop();
        closeGal();
        if (typeof $.magnificPopup !== 'undefined') $.magnificPopup.close();
    }
});


/*  NUMBER COUNTER ANIMATION*/
var numAnimated = false;
window.addEventListener('scroll', function() {
    var hero = document.getElementById('hero');
    if (!numAnimated && hero && window.scrollY > hero.offsetHeight - 300) {
        numAnimated = true;
        document.querySelectorAll('.snum').forEach(function(el) {
            var txt = el.textContent;
            var num = parseInt(txt);
            var suf = txt.replace(/[0-9]/g, '');
            if (isNaN(num)) return;
            var start = 0;
            var step = Math.ceil(num / 55);
            var iv = setInterval(function() {
                start += step;
                if (start >= num) {
                    start = num;
                    clearInterval(iv);
                }
                el.textContent = start + suf;
            }, 1400 / 55);
        });
    }
});