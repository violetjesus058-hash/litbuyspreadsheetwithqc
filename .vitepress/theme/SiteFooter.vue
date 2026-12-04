<script setup>
import { siteName, catalog, discord, productRel, communityRel, footerCategories, footerBrands } from './site-data.js';
import Icon from './Icon.vue';
</script>

<template>
  <footer class="directory-footer">
    <div class="section-wrap">
      <div class="directory-footer-top">
        <div class="directory-footer-intro">
          <a class="directory-footer-name" href="/">{{ siteName }}</a>
          <p>Independent Litbuy finds and order field notes. Understand QC questions, size mismatches and tracking gaps before asking for the next step.</p>
          <a class="directory-footer-cta" :href="catalog({}, 'footer_cta')" target="_blank" :rel="productRel">Browse Litbuy finds <Icon name="external" /></a>
        </div>

        <nav class="directory-footer-group" aria-labelledby="footer-categories-title">
          <h2 id="footer-categories-title">Categories</h2>
          <a v-for="item in footerCategories" :key="item.label" :href="catalog({ category: item.value }, 'footer_category')" target="_blank" :rel="productRel">{{ item.label }}</a>
        </nav>

        <div class="directory-footer-right">
          <nav class="directory-footer-group" aria-labelledby="footer-browse-title">
            <h2 id="footer-browse-title">Browse</h2>
            <a href="/">Home</a>
            <a :href="catalog({}, 'footer_browse')" target="_blank" :rel="productRel">All finds</a>
            <a href="#footer-brands">Brand index</a>
            <a href="/#case-desk">Order case desk</a>
          </nav>
          <nav class="directory-footer-group" aria-labelledby="footer-help-title">
            <h2 id="footer-help-title">Help</h2>
            <a href="/guide">How to buy</a>
            <a href="/qc-issues">QC questions</a>
            <a href="/order-issues">Order issues</a>
            <a href="/shipping-issues">Shipping issues</a>
            <a href="/#faq">FAQ</a>
            <a :href="discord" target="_blank" :rel="communityRel">Product help & after-sales ↗</a>
          </nav>
        </div>
      </div>

      <section id="footer-brands" class="directory-footer-brands" aria-labelledby="footer-brands-title">
        <h2 id="footer-brands-title">Brands</h2>
        <nav aria-label="Catalog brand index" class="directory-footer-brand-links">
          <a v-for="brand in footerBrands" :key="brand.value" :href="catalog({ brand: brand.value }, 'footer_brand')" target="_blank" :rel="productRel">{{ brand.label }}</a>
        </nav>
      </section>

      <div class="directory-footer-disclosures">
        <div>
          <p><strong>Who runs this site?</strong> Litbuy Spreadsheet with QC is an independent navigation and order-guidance project. We organize catalog routes and practical field notes to help you ask clear, evidence-based questions. Our guides are general information, not a product test or a guarantee.</p>
          <p><strong>Independence.</strong> This site is not owned, operated or endorsed by Litbuy, Taobao, Weidian, 1688 or any brand shown. Brand names are catalog navigation labels only; they do not establish authorization, affiliation or authenticity.</p>
        </div>
        <div>
          <p><strong>Not a store.</strong> We do not sell products, hold inventory, process payments, place orders, take warehouse QC photos, arrange shipping or approve refunds. Purchases are made by you through third parties, under their current terms.</p>
          <p><strong>Referral disclosure.</strong> Product catalog links carry attribution and may provide a benefit to this site. No specific commission, signup reward, coupon or discount is promised. Review any offer’s actual terms at the destination.</p>
          <p><strong>External content.</strong> Listings, prices, stock, images and policies can change. We do not control third-party content or guarantee its accuracy, legality or quality. Verify the exact product and available QC before purchasing. Community discussions are not official agent support.</p>
        </div>
      </div>

      <div class="directory-footer-bottom">
        <p>© 2026 {{ siteName }}.</p>
        <nav aria-label="Footer legal links"><a href="/about">About</a><a href="/privacy-policy">Privacy policy</a><a :href="discord" target="_blank" :rel="communityRel">Discord community</a></nav>
      </div>
    </div>
  </footer>
</template>
