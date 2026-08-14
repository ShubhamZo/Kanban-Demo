export type FormErrors = {
    title?: string;
    status?: string;
};

type TaskFormData = {
    title: string;
    status: string;
};

export const validateFormData = ({ title, status} : TaskFormData): FormErrors => {
    const error: FormErrors = {};
    if (title.trim() === '') {
        error.title = 'Required!';
    } else if (title.length > 200) {
        error.title = 'Title must be 200 characters or less';
    }
    
    if(!status) {
        error.status = 'Required!'
    }

    return error;
}  