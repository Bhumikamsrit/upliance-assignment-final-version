export type FieldType = 'text'|'number'|'textarea'|'select'|'radio'|'checkbox'|'date'
export interface Validation { type: 'notEmpty'|'minLength'|'maxLength'|'email'|'password', value?: number, message?: string }
export interface DerivedField { parentIds: string[], formula: string }
export interface Field { id: string, type: FieldType, label: string, required?: boolean, defaultValue?: any, options?: string[], validations?: Validation[], derived?: DerivedField | null }
export interface FormSchema { id: string, name: string, createdAt: string, fields: Field[] }
