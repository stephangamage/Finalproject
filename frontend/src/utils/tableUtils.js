const createHeadCell = (id, title, align) => {
  return {
    id: id,
    align: align ? align : 'center',
    disablePadding: false,
    label: title
  };
};

const createData = (columnNames, values) => {
  let result = {};
  for (let i = 0; i < columnNames.length; i++) {
    result[columnNames[i]] = values[i];
  }
  return result;
};
export { createData, createHeadCell };
