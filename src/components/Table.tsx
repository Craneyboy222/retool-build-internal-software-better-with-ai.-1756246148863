import React from 'react';

interface TableProps {
  columns: { header: string; accessor: string; }[];
  data: any[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => {
  return (
    <table className="min-w-full bg-white">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.accessor} className="py-2 px-4 bg-gray-200 text-left text-sm font-medium text-gray-500">
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index} className="border-t">
            {columns.map((col) => (
              <td key={col.accessor} className="py-2 px-4 text-sm text-gray-700">
                {row[col.accessor]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;