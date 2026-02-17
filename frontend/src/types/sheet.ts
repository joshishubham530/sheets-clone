export interface ICell {
    value: string;
    formula?: string;
    style?: Record<string, any>;
}

export interface ISheet {
    _id: string;
    title: string;
    owner: {
        _id: string;
        name: string;
        email: string;
    };
    collaborators: {
        user: string;
        permission: 'view' | 'edit';
    }[];
    rows: number;
    cols: number;
    data: Record<string, ICell>;
    createdAt: string;
    updatedAt: string;
}
