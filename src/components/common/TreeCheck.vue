<template>
    <div class="tree-wrapper">
        <!-- PrimeVue Tree Component -->
        <Tree :value="treeData" selectionMode="checkbox" v-model:selectionKeys="internalSelectedKeys" @node-select="onNodeSelect" @node-unselect="onNodeUnselect" class="w-full">
            <template #default="{ node }">
                <div @click="onNodeLabelClick(node, $event)" class="p-tree-label">
                    {{ node.label }}
                </div>
            </template>
        </Tree>
    </div>
</template>

<script setup>
import Tree from 'primevue/tree';
import { onMounted, ref, watch } from 'vue';

// Props: treeData, v-model:selectionKeys
const props = defineProps({
    treeData: { type: Array, default: () => [] },
    modelValue: { type: Object, default: () => ({}) } // selectionKeys 전달용
});

const emit = defineEmits(['update:modelValue', 'change', 'node-click']);

// 내부 선택 상태
const internalSelectedKeys = ref({});

// 외부 값 반영
watch(
    () => props.modelValue,
    (val) => {
        if (val && typeof val === 'object') {
            //internalSelectedKeys.value = { ...val };
        }
    },
    { immediate: true, deep: true }
);

// 내부 값 변경 시 부모에 전달
watch(
    internalSelectedKeys,
    (val) => {
        const checkedKeys = getCheckedKeys(val); // 체크된 키 배열만 추출
        emit('update:modelValue', checkedKeys);
        emit('change', checkedKeys);
        console.log('✅ Checked keys:', checkedKeys); // 확인용 로그
    },
    { deep: true }
);

const getCheckedKeys = (treeState) => {
    return Object.keys(treeState).filter((key) => treeState[key]?.checked);
};

// 선택 이벤트
const onNodeSelect = (event) => {
    console.log('▶ Checkbox selected:', event.node);
};

const onNodeUnselect = (node) => {
    console.log('⛔ Checkbox unselected:', node);
};

// ✅ 노드 클릭 (체크박스 클릭과는 별개)
const onNodeLabelClick = (node, event) => {
    const domEvent = event.originalEvent || event;
    //const node = event.node; // 클릭된 노드 데이터
    if (!domEvent) return;

    // 체크박스 클릭이면 무시
    if (domEvent.target.closest('.p-checkbox-input')) {
        console.log('✅ Checkbox clicked:', node);
    } else {
        console.log('🟢 Label clicked:', node);
        emit('change', node); // 부모에게 라벨 클릭 노드 전달
    }
};

onMounted(() => {
    console.log('🌳 NodeTree mounted:', props.treeData);
});
</script>

<style scoped>
.tree-wrapper {
    height: 100%;
    width: 100%;
}
</style>
