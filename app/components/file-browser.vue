<template>
	<v-sheet class="la-file-browser">
		<v-container fluid class="pa-0">
			<v-row>
				<v-col cols="12" md="4" class="pa-2">
					<file-browser-tree ref="ref_tree" @selected="onNodeSelected" />
				</v-col>
				<v-spacer></v-spacer>
				<v-col cols="12" md="8" class="pa-2">
					<file-browser-grid ref="ref_grid" v-model:selected_item="selected_item"
						:field_media_file="field_media_file" :permissions="permissions" @folder:new="onNewFolder"
						@folder:delete="onDeleteFolder" @items:selected="onSelectItems" />
				</v-col>
			</v-row>
		</v-container>
	</v-sheet>
</template>

<script setup>

// Plugins
const { $admin_page } = useNuxtApp();

// Emits
const emit = defineEmits(["items:selected"]);

// Template Ref
const ref_tree = useTemplateRef("ref_tree");
const ref_grid = useTemplateRef("ref_grid");

// Props
const { title, field_media_file, permission_page_class } = defineProps({
	title: {
		type: String,
		default: 'File Browser',
	},
	field_media_file: {
		type: Object,
		default: null,
	},
	// Admin page that holds the Media Gallery permissions (API: App\AdminPage\Media\MediaGalleryPage)
	permission_page_class: {
		type: String,
		default: 'App\\AdminPage\\Media\\MediaGalleryPage',
	},
});

const selected_item = defineModel('selected_item', { default: [] });

// Refs
// Browsing is always allowed; changes follow the role's Media Gallery permissions
const permissions = ref({
	insertable: false,
	editable: false,
	deletable: false,
	delete_folder: false,
});

// Functions
async function loadPermissions() {
	const res_data = await $admin_page.getLayout(permission_page_class);
	if (!res_data?.result || !res_data.layout) {
		return;
	}

	const layout = res_data.layout;
	const action_codes = (layout.actions || []).map((action) => action.code);
	permissions.value = {
		insertable: !!layout.insertable,
		editable: !!layout.editable,
		deletable: !!layout.deletable,
		delete_folder: action_codes.includes("delete_folder"),
	};
}

function onNodeSelected(node) {
	console.log("node",node);
	ref_grid.value.setCurrentFolder(node);
}

function onNewFolder() {
	ref_tree.value.openSelectedFolder();
}

function onDeleteFolder() {
	ref_tree.value.onDeleteFolder();
}

function onSelectItems(item) {
	emit("items:selected", item);
}

onMounted(() => {
	loadPermissions();
});

</script>

<style lang="less">
.la-file-browser {}
</style>
