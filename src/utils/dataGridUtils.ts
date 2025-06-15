import DataGrid from 'devextreme/ui/data_grid';

/**
 * Finds all DataGrid instances in the current DOM
 * @returns Set of DataGrid instances
 */
export const findDataGridInstances = (): Set<DataGrid> => {
  const instances = new Set<DataGrid>();

  // Using jQuery selector to find all DataGrid row views
  $(".dx-datagrid-rowsview").each(function() {
    const $gridContainer = $(this).closest(".dx-datagrid");
    const instance = $gridContainer.parent().dxDataGrid("instance");
    
    if (instance) {
      instances.add(instance);
    }
  });

  return instances;
};
