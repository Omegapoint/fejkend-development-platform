import type { Meta, StoryObj } from '@storybook/angular-vite';
import { TableComponent, TableColumn } from '../mapleseed/table/table.component';

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  department: string;
}

const tableData: Employee[] = [
  { id: 1, firstName: 'John', lastName: 'Doe', department: 'Sample Department A' },
  { id: 2, firstName: 'Jane', lastName: 'Smith', department: 'Sample Department B' },
  { id: 3, firstName: 'User', lastName: 'One', department: 'Testing' },
  { id: 4, firstName: 'User', lastName: 'Two', department: 'Development' },
];

const tableColumns: TableColumn<Employee>[] = [
  { header: 'ID', field: 'id' },
  { header: 'First Name', field: 'firstName' },
  { header: 'Last Name', field: 'lastName' },
  {
    header: 'Full Name',
    valueFormatter: (item) => `${item.firstName} ${item.lastName}`,
  },
  { header: 'Department', field: 'department' },
];

const meta: Meta<TableComponent<Employee>> = {
  title: 'Example/Table',
  component: TableComponent,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<TableComponent<Employee>>;

export const Default: Story = {
  args: {
    label: 'Employee Overview',
    columns: tableColumns,
    data: tableData,
  },
};
