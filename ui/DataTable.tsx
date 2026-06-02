type Column<T> = {
  key: keyof T;
  title: string;
  render?: (row: T) => React.ReactNode;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  data: T[];
  render?: (row: T) => React.ReactNode;
};

export default function DataTable<T>({ columns, data }: DataTableProps<T>) {

  return (
    <div className="table-wrapper">
      <table className="table-base">
        <thead className="table-head">
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)}>{column.title}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {!data ? (
            <tr>
              <td colSpan={columns.length} className="table-empty">
                No data available
              </td>
            </tr>
          ) : data.length > 0 ? (
            data?.map((row, index) => (
              <tr key={index} className="table-row">
                {columns.map((column) => (
                  <td key={String(column.key)} className="table-cell">
                    {column.render
                      ? column.render(row)
                      : String(row[column.key])}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="table-empty">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
