<template>
    <!-- 🔸 Radio 모드 -->
    <div v-if="type === 'radio'" class="flex grid items-center gap-4" :class="`grid-cols-4`">
        <div v-for="(option, index) in items" :key="index" class="flex items-center gap-2" :class="`col-span-2`">
            <RadioButton :id="`${idPrefix}-${index}`" v-model="internalValue" :name="name" :value="option[valueKey]" :disabled="disabled" />
            <label :for="`${idPrefix}-${index}`">{{ option[labelKey] }}</label>
        </div>
    </div>

    <!-- 🔸 Select 모드 -->
    <Select v-else v-model="internalValue" :options="items" :optionLabel="labelKey" :optionValue="valueKey" :placeholder="placeholder" :loading="loading" :disabled="disabled" :filter="filter" @change="onChange" @show="onShow" />
</template>

<script setup lang="ts">
import RadioButton from 'primevue/radiobutton';
import Select from 'primevue/select';
import { nextTick, onMounted, ref, watch } from 'vue';
import axios from '../../api/index';

// =======================
// 🔸 Props 정의
// =======================
const props = defineProps({
    modelValue: [String, Number, Object],
    defaultValue: [String, Number],
    type: { type: String, default: 'select' }, // select | radio
    options: { type: Array, default: () => [] }, // 정적 옵션
    apiPath: { type: String, default: '' },
    params: { type: Object, default: () => ({}) },
    labelKey: { type: String, default: 'label' },
    valueKey: { type: String, default: 'value' },
    name: { type: String, default: 'combo' },
    placeholder: { type: String, default: '선택하세요' },
    disabled: { type: Boolean, default: false },
    columns: { type: Number, default: 8 }, // radio 전용
    colspans: { type: Number, default: 4 }, // radio 전용
    filter: { type: Boolean, default: false },
    autoSelectFirst: { type: Boolean, default: true } // ✅ 부모에서도 제어 가능
});

const emit = defineEmits(['update:modelValue', 'change']);

// =======================
// 🔸 상태 변수
// =======================
const items = ref<any[]>([]);
const internalValue = ref(props.modelValue ?? props.defaultValue);
const loading = ref(false);
const idPrefix = Math.random().toString(36).substring(2, 8);
const DEFAULT_API_PATH = '/cmmn/cmmnCombo/inqrList';

// =======================
// 🔸 안전한 overlay width 조정 (Dropdown 전용)
// =======================
const onShow = async function (this: any) {
    await nextTick();

    if (this?.$options?.name === 'Dropdown' && this?.overlay && this?.$el) {
        this.overlay.style.minWidth = `${this.$el.offsetWidth}px`;
    }
};

// =======================
// 🔸 Props 감시 및 internalValue 동기화
// =======================
watch(
    () => props.modelValue,
    (val) => {
        if ((val === undefined || val === null || val === '') && props.defaultValue) {
            internalValue.value = props.defaultValue;
            emit('update:modelValue', props.defaultValue);
        } else {
            internalValue.value = val;
        }
    },
    { immediate: true }
);

watch(internalValue, (val) => emit('update:modelValue', val));

// =======================
// 🔸 API 호출 함수
// =======================
interface FetchParams {
    [key: string]: any;
    autoSelectFirst?: boolean;
}

const fetchItems = async (customParams: FetchParams = {}, customPath?: string) => {
    const path = customPath || props.apiPath || DEFAULT_API_PATH;
    loading.value = true;

    try {
        const payload = { ...props.params, ...customParams };
        const res = await axios.post(path, payload);
        const list = res?.data ?? res;
        items.value = Array.isArray(list) ? list : [];

        // ✅ autoSelectFirst 옵션 처리
        const shouldAutoSelect = customParams.autoSelectFirst ?? props.autoSelectFirst;
        if (shouldAutoSelect && items.value.length > 0) {
            const match = items.value.find((opt) => opt[props.valueKey] === internalValue.value);
            if (!match) {
                internalValue.value = items.value[0][props.valueKey];
                emit('update:modelValue', internalValue.value);
                emit('change', internalValue.value);
            }
        }
    } catch (err) {
        console.error('CodeCombo fetchItems error:', err);
        items.value = [];
    } finally {
        loading.value = false;
    }
};

// =======================
// 🔸 초기 로드
// =======================
onMounted(() => {
    if (props.options.length) {
        items.value = props.options;
    } else {
        fetchItems();
    }
});

// =======================
// 🔸 이벤트
// =======================
const onChange = () => {
    emit('update:modelValue', internalValue.value);
    emit('change', internalValue.value);
};

const clear = () => {
    internalValue.value = '';
    emit('update:modelValue', '');
    emit('change', '');
};

// =======================
// 🔸 외부 접근 허용
// =======================
defineExpose({
    fetchItems,
    clear
});
</script>
