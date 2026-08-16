import { analyticsConfig } from "@/lib/config";

/**
 * Analytics provider scripts. IDs come from environment variables.
 * Renders nothing when ANALYTICS_PROVIDER=none.
 */
export default function Analytics() {
  if (analyticsConfig.provider === "none") return null;

  if (analyticsConfig.provider === "gtm") {
    return (
      <>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${analyticsConfig.gtmId}');`,
          }}
        />
      </>
    );
  }

  if (analyticsConfig.provider === "ga") {
    const id = analyticsConfig.id;
    return (
      <>
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${id}',{anonymize_ip:true});`,
          }}
        />
      </>
    );
  }

  if (analyticsConfig.provider === "meta") {
    return (
      <script
        dangerouslySetInnerHTML={{
          __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${analyticsConfig.metaPixelId}');fbq('track','PageView');`,
        }}
      />
    );
  }

  if (analyticsConfig.provider === "linkedin") {
    return (
      <script
        dangerouslySetInnerHTML={{
          __html: `_linkedin_partner_id="${analyticsConfig.linkedinInsightTagId}";
window._linkedin_data_partner_ids=window._linkedin_data_partner_ids||[];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);
(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};
window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];
var b=document.createElement("script");b.type="text/javascript";b.async=true;
b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";
s.parentNode.insertBefore(b,s)})(window.lintrk);`,
        }}
      />
    );
  }

  return null;
}

/** GTM noscript fallback (placed right after opening body). */
export function AnalyticsNoScript() {
  if (analyticsConfig.provider !== "gtm" || !analyticsConfig.gtmId) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${analyticsConfig.gtmId}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="gtm"
      />
    </noscript>
  );
}
