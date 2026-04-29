document.addEventListener('DOMContentLoaded', () => {
    const qaema = document.getElementById('qaema');
    const zir_sabah = document.getElementById('zir_sabah');
    const zir_masaa = document.getElementById('zir_masaa');
    const risalat_tam = document.getElementById('risalat_tam');
    const zir_iadat = document.getElementById('zir_iadat');

    const fahas_al_waqt = () => {
        const saah = new Date().getHours();
        return (saah >= 4 && saah < 16) ? 'sabah' : 'masaa';
    };

    const hifz_al_taqadum = (id, raqam) => {
        chrome.storage.local.get(['taqadum'], (natija) => {
            const malaf = natija.taqadum || {};
            malaf[id] = raqam;
            chrome.storage.local.set({ taqadum: malaf });
        });
    };

    const fahas_al_tam = () => {
        const ashiya_zahirah = qaema.querySelectorAll('.bitaqa:not(.makhfi)');
        if (ashiya_zahirah.length === 0) {
            risalat_tam.classList.remove('makhfi');
        } else {
            risalat_tam.classList.add('makhfi');
        }
    };

    const ard = (noa) => {
        qaema.innerHTML = '';
        risalat_tam.classList.add('makhfi');
        
        chrome.storage.local.get(['taqadum'], (natija) => {
            const malaf = natija.taqadum || {};
            const asrar_haliya = bayanat[noa];
            
            asrar_haliya.forEach((zekr) => {
                const al_adad_al_hali = malaf[zekr.id] !== undefined ? malaf[zekr.id] : zekr.adad;

                if (al_adad_al_hali === 0) return;

                const bitaqa = document.createElement('div');
                bitaqa.className = 'bitaqa';
                bitaqa.dataset.id = zekr.id;
                bitaqa.dataset.adad = al_adad_al_hali;
                
                const nass = document.createElement('p');
                nass.className = 'nass';
                nass.innerText = zekr.nass;
                bitaqa.appendChild(nass);

                const addad_raqam = document.createElement('span');
                addad_raqam.className = 'addad';
                addad_raqam.innerText = al_adad_al_hali;
                if (al_adad_al_hali <= 1 && zekr.adad === 1) addad_raqam.style.display = 'none';
                bitaqa.appendChild(addad_raqam);

                bitaqa.addEventListener('click', function() {
                    let raqam = parseInt(this.dataset.adad);
                    raqam--;
                    this.dataset.adad = raqam;
                    
                    if (raqam > 0) {
                        this.querySelector('.addad').innerText = raqam;
                        this.querySelector('.addad').style.display = 'inline-block';
                        hifz_al_taqadum(zekr.id, raqam);
                    } else {
                        hifz_al_taqadum(zekr.id, 0);
                        this.style.opacity = '0';
                        setTimeout(() => {
                            this.classList.add('makhfi');
                            fahas_al_tam();
                        }, 200);
                    }
                });

                qaema.appendChild(bitaqa);
            });
            fahas_al_tam();
        });
    };

    let noa_al_aan = fahas_al_waqt();
    if (noa_al_aan === 'sabah') zir_sabah.classList.add('faal');
    else zir_masaa.classList.add('faal');
    ard(noa_al_aan);

    zir_sabah.addEventListener('click', () => {
        zir_sabah.classList.add('faal');
        zir_masaa.classList.remove('faal');
        ard('sabah');
    });

    zir_masaa.addEventListener('click', () => {
        zir_masaa.classList.add('faal');
        zir_sabah.classList.remove('faal');
        ard('masaa');
    });

    zir_iadat.addEventListener('click', () => {
        chrome.storage.local.set({ taqadum: {} }, () => {
            const noa = zir_sabah.classList.contains('faal') ? 'sabah' : 'masaa';
            ard(noa);
        });
    });
});