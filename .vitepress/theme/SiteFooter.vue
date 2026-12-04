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
          <p><strong>Independent guide.</strong> Not affiliated with Litbuy, sellers or brands. We provide product navigation and general guidance—not sales or official order support. <a class="disclosure-link" href="/about">About this site <span aria-hidden="true">→</span></a></p>
        </div>
        <div>
          <p><strong>Links & community.</strong> Catalog links may provide a referral benefit. Check current listings, QC and terms before buying. Discord is for discussion, not account action.</p>
        </div>
      </div>

      <div class="directory-footer-bottom">
        <p>© 2026 {{ siteName }}.</p>
        <nav aria-label="Footer legal links"><a href="/about">About</a><a href="/privacy-policy">Privacy policy</a><a :href="discord" target="_blank" :rel="communityRel">Discord community</a></nav>
      </div>
    </div>
  </footer>
</template>
