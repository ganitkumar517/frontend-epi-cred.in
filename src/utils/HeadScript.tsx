import React from 'react';
import Script from 'next/script'; // Only if using Next.js; remove if not

const HeadScript = () => {
  return (
    <>
      {/* Google Tag Manager - Optimized with lazy loading */}
      <Script
        id="google-tag-manager"
        strategy="lazyOnload" // Delays loading until after page load
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){
            w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-KSGTQNSW');`,
        }}
      />

      {/* Microsoft Clarity - Already deferred, converted to Script */}
      <Script
        id="microsoft-clarity"
        strategy="lazyOnload" // Consistent with GTM for non-critical load
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "pyd5ve3j8t");
          `,
        }}
      />
    </>
  );
};

export default HeadScript;