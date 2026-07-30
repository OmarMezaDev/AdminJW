const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const validateEmail = (email: string, pattern: RegExp | null = null) => {

    if (!pattern)
        pattern = regex;

    return pattern.test(email);

}