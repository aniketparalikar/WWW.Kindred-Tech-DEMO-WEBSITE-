diff --git a/.github/workflows/deploy.yml b/.github/workflows/deploy.yml
new file mode 100644
index 0000000..3b635e2
--- /dev/null
+++ b/.github/workflows/deploy.yml
@@ -0,0 +1,39 @@
+name: Deploy to GitHub Pages
+
+on:
+  push:
+    branches: [main]
+  workflow_dispatch:
+
+permissions:
+  contents: read
+  pages: write
+  id-token: write
+
+concurrency:
+  group: pages
+  cancel-in-progress: true
+
+jobs:
+  build:
+    runs-on: ubuntu-latest
+    steps:
+      - uses: actions/checkout@v4
+      - uses: actions/setup-node@v4
+        with:
+          node-version: 22
+      - run: npm install --legacy-peer-deps
+      - run: npm run build
+      - uses: actions/upload-pages-artifact@v3
+        with:
+          path: dist
+
+  deploy:
+    needs: build
+    runs-on: ubuntu-latest
+    environment:
+      name: github-pages
+      url: ${{ steps.deployment.outputs.page_url }}
+    steps:
+      - id: deployment
+        uses: actions/deploy-pages@v4
diff --git a/src/data/catalog.ts b/src/data/catalog.ts
index 7d34aa0..2ef4f3e 100644
--- a/src/data/catalog.ts
+++ b/src/data/catalog.ts
@@ -46,10 +46,10 @@ export interface HeroMedia {
 }
 
 export const HERO_MEDIA: HeroMedia = {
-  lifestyleImage: '/src/assets/images/hero_lifestyle_1797772846549.jpg',
+  lifestyleImage: `${import.meta.env.BASE_URL}src/assets/images/hero_lifestyle_1797772846549.jpg`,
   lifestyleAlt:
     'Minimalist matte sage smartphone resting on a sunlit oak kitchen table beside reading glasses and a ceramic coffee cup',
-  familyImage: '/src/assets/images/hero_family_snapshot_1797772848591.jpg',
+  familyImage: `${import.meta.env.BASE_URL}src/assets/images/hero_family_snapshot_1797772848591.jpg`,
   familyAlt: 'Grandmother and granddaughter smiling while looking at a phone together',
 };
 
@@ -73,7 +73,7 @@ export const PRODUCTS: Product[] = [
     summary: 'Extra-loud speaker, large-print menu mode, and 3-day battery life.',
     description:
       'Designed from the ground up to feel calm and predictable. Choose between a classic app layout or oversized high-contrast home tiles, hear every caller clearly even in a busy kitchen, and go days between charges.',
-    image: '/src/assets/images/phone_clearphone_1797772847190.jpg',
+    image: `${import.meta.env.BASE_URL}src/assets/images/phone_clearphone_1797772847190.jpg`,
     imageAlt: 'Techie Phone in matte sage green with large home icons',
     fallbackKind: 'phone-sage',
     optionsLabel: 'Finish',
@@ -107,7 +107,7 @@ export const PRODUCTS: Product[] = [
     summary: 'Sharp family camera, fast charging, and an easy-to-read 6.4-inch screen.',
     description:
       'A crisp, reliable smartphone for photos, video calls, banking, and maps—without clutter or confusing pop-ups. Ships with clean essential apps ready to use and a battery that tops up in under an hour.',
-    image: '/src/assets/images/phone_everyday_1797772847992.jpg',
+    image: `${import.meta.env.BASE_URL}src/assets/images/phone_everyday_1797772847992.jpg`,
     imageAlt: 'Kindred Everyday 12 brushed aluminum smartphone',
     fallbackKind: 'phone-silver',
     optionsLabel: 'Finish',
@@ -141,7 +141,7 @@ export const PRODUCTS: Product[] = [
     summary: 'Real raised keypad buttons, one-touch emergency dial, and loud ringtone.',
     description:
       'Close it to hang up, open it to answer. Big, well-spaced keys with crisp white lettering make dialing effortless without squinting at a touchscreen, while a dedicated side button calls your trusted contact instantly.',
-    image: '/src/assets/images/phone_flip_1797772847874.jpg',
+    image: `${import.meta.env.BASE_URL}src/assets/images/phone_flip_1797772847874.jpg`,
     imageAlt: 'Kindred Flip Classic charcoal flip phone with large physical keypad',
     fallbackKind: 'phone-flip',
     optionsLabel: 'Finish',
@@ -172,7 +172,7 @@ export const PRODUCTS: Product[] = [
     summary: 'Soft non-slip texture with raised edges to guard your screen.',
     description:
       'A matte, velvety finish that stays secure in dry hands and slides easily out of coat pockets without clinging to lint. Raised corners cushion drops on tile or pavement.',
-    image: '/src/assets/images/acc_case_1797772848295.jpg',
+    image: `${import.meta.env.BASE_URL}src/assets/images/acc_case_1797772848295.jpg`,
     imageAlt: 'Matte terracotta soft-grip silicone phone case',
     fallbackKind: 'case',
     optionsLabel: 'Model & Color',
diff --git a/vite.config.ts b/vite.config.ts
index c48ab72..85bb708 100644
--- a/vite.config.ts
+++ b/vite.config.ts
@@ -6,6 +6,8 @@ import {defineConfig} from 'vite';
 
 export default defineConfig(() => {
   return {
+    // Relative base so the built site works on GitHub Pages project URLs.
+    base: './',
     plugins: [
       react(),
       tailwindcss(),
