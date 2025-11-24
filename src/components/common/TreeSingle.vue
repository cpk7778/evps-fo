<template>
    <div class="tree-wrapper">
        <Tree :value="treeData" selectionMode="single" v-model:selection="internalSelectedKey" @node-select="onNodeSelect" class="w-full" />
    </div>
</template>

<script setup>
import Tree from 'primevue/tree';
import { ref, watch } from 'vue';

// Props 정의
const props = defineProps({
    treeData: { type: Array, default: () => [] },
    modelValue: { type: [String, Number], default: null }
});
// 부모 이벤트 emit
const emit = defineEmits(['update:modelValue', 'node-click']);
// 내부 선택 키
const internalSelectedKey = ref(props.modelValue);
// props.modelValue가 바뀌면 내부 값 동기화
watch(
    () => props.modelValue,
    (val) => {
        internalSelectedKey.value = val;
    },
    { immediate: true, deep: true }
);

// 내부 값 변경 시 부모로 전달
watch(internalSelectedKey, (val) => {
    emit('update:modelValue', val);
    console.log('✅ Checked keys:', val); // 확인용 로그
});

const onNodeSelect = (node) => {
    // 클릭한 노드 전체 정보
    console.log('선택된 노드 전체:', node);
    emit('node-click', node);
};
</script>

<style scoped>
.tree-wrapper {
    width: 100%;
    height: 100%;
}
</style>
