import { reactive } from 'vue';

const state = reactive({
    messages: []
});

function show(message, type = 'info') {
    state.messages.push({ message, type, id: Date.now() });
    setTimeout(() => state.messages.shift(), 3000);
}

export const toast = {
    info: (msg) => show(msg, 'info'),
    success: (msg) => show(msg, 'success'),
    error: (msg) => show(msg, 'error'),
    state
};
