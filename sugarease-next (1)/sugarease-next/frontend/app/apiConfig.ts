export const getApiBase = () => {
    if (typeof window !== 'undefined') {
        return `http://${window.location.hostname}:5001`;
    }
    return 'http://localhost:5001';
};
