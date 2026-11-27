import React from 'react';
import { useTranslation } from 'react-i18next';
import './Contact.css';

export default function Contact() {
    const { t } = useTranslation();

    return (
        <div className="contact-page">
            <h1>{t('contact.title')}</h1>
            <p className="contact-intro">
                {t('contact.intro')}
            </p>

            <div className="contact-container">
                <div className="contact-info">
                    <h2>{t('contact.infoTitle')}</h2>
                    <ul>
                        <li><strong>{t('contact.addressLabel')}:</strong> {t('contact.addressValue')}</li>
                        <li><strong>{t('contact.phoneLabel')}:</strong> {t('contact.phonePlaceHolder')}</li>
                        <li><strong>{t('contact.emailLabel')}:</strong> {t('contact.emailPlaceHolder')}</li>
                        <li><strong>{t('contact.instagramLabel')}:</strong> {t('contact.instagramPlaceHolder')}</li>
                    </ul>

                    <div className="map-placeholder">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1271.2947659733434!2d14.88383182648501!3d50.41148687933349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470955c2afc76cdd%3A0x5281ca085a44c96!2zTcOham92w6EgMjkzLCAyOTMgMDEgTWxhZMOhIEJvbGVzbGF2IDEtxIxlamV0aWNl!5e0!3m2!1scs!2scz!4v1795783748987!5m2!1scs!2scz"
                            width="600"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}