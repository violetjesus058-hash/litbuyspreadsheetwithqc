<script setup>
import { computed, ref, watch, useId } from 'vue';
import { issues, stages, describeCase, copyText } from './logic.mjs';
import Icon from './Icon.vue';
const issue = ref('size');
const stage = ref('warehouse');
const status = ref('');
const uid = useId();
let request = 0;
const result = computed(() => describeCase(issue.value, stage.value));
watch([issue, stage], () => { request++; status.value = ''; }, { flush: 'sync' });
function reset() { issue.value = 'size'; stage.value = 'warehouse'; request++; status.value = ''; }
async function copyMessage() {
  const current = ++request;
  status.value = 'copying';
  const outcome = await copyText(result.value.message, typeof navigator !== 'undefined' ? navigator.clipboard : null);
  if (current === request) status.value = outcome;
}
</script>

<template>
  <div class="case-tool">
    <div class="case-controls">
      <fieldset><legend>01 / Choose the issue</legend><div class="issue-buttons">
        <button v-for="item in issues" :key="item.key" type="button" :aria-pressed="issue === item.key" @click="issue = item.key"><span>{{ item.number }}</span>{{ item.label }}<Icon name="arrow" /></button>
      </div></fieldset>
      <div class="stage-select"><label :for="uid + '-stage'">02 / Where is the order?</label><select :id="uid + '-stage'" v-model="stage"><option v-for="item in stages" :key="item.key" :value="item.key">{{ item.label }}</option></select></div>
      <p class="case-limit">No account lookup. No automated diagnosis.<br>Your selections only change this guide.</p>
      <button class="reset" type="button" @click="reset">Reset the case desk</button>
    </div>
    <div v-if="result" class="case-result">
      <div class="case-result-heading"><span class="eyebrow">A STARTING POINT / NOT A VERDICT</span><span class="stage-badge">{{ result.stage.label }}</span></div>
      <h3>{{ result.issue.label }}</h3>
      <div class="case-advice" aria-live="polite">
        <section><h4>Keep the evidence together.</h4><ul><li v-for="text in result.evidence" :key="text">{{ text }}</li></ul></section>
        <section><h4>Ask about the next step.</h4><ul><li v-for="text in result.next" :key="text">{{ text }}</li></ul></section>
      </div>
      <a class="text-link" :href="result.guide">Read the detailed guide <Icon name="arrow" /></a>
      <div class="message-block"><div class="message-heading"><label :for="uid + '-message'">03 / A message you can adapt</label><button type="button" class="copy-button" :disabled="status === 'copying'" @click="copyMessage"><Icon name="copy" />{{ status === 'copying' ? 'Copying…' : 'Copy template' }}</button></div>
        <textarea :id="uid + '-message'" :value="result.message" readonly spellcheck="false" :aria-describedby="uid + '-privacy'"></textarea>
        <p class="copy-status" role="status">{{ status === 'copied' ? 'Template copied. Add details only in the official support channel.' : status === 'manual' ? 'Clipboard unavailable. Select the text above and copy it manually.' : 'Copy a starting point, not a submitted support request.' }}</p>
        <p :id="uid + '-privacy'" class="fine-print">Placeholders are intentional. Do not enter private details here or post them publicly. This site cannot send a message, open a claim or authorize a return.</p>
      </div>
    </div>
  </div>
</template>
