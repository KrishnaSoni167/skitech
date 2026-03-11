// Shared TypeScript types for skitech-dash

export interface Employee {
  id: string;
  name: string;
  role: string;
  email: string;
  propertyId: string;
  createdAt: string;
}

export interface Property {
  id: string;
  name: string;
  location: string;
  type: string;
  createdAt: string;
}

export interface KRA {
  id: string;
  title: string;
  target: number;
  actual: number;
  unit: string;
  employeeId: string;
  period: string;
}

export interface SOP {
  id: string;
  title: string;
  category: string;
  content: string;
  updatedAt: string;
}

export interface Supply {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  propertyId: string;
}

export interface Report {
  id: string;
  title: string;
  type: string;
  period: string;
  generatedAt: string;
}
