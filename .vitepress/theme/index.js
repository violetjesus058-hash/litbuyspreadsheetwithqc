import Layout from './Layout.vue';
import CaseDesk from './CaseDesk.vue';
import './custom.css';
export default {
  Layout,
  enhanceApp({ app }) { app.component('CaseDesk', CaseDesk); },
};
