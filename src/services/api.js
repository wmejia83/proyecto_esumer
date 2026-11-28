const API_URL =
    import.meta.env.VITE_API_URL;


async function request(
    path,
    options = {}
) {

    const response =
        await fetch(
            `${API_URL}${path}`,
            {
                ...options,

                credentials:
                    "include",

                headers: {
                    "Content-Type":
                        "application/json",

                    ...options.headers
                }
            }
        );


    const data =
        await response.json();


    if (!response.ok) {

        throw new Error(
            data.message
            || "No fue posible completar la solicitud."
        );

    }


    return data;

}


export async function getProducts() {

    return request(
        "/products"
    );

}


export async function getCategories() {

    return request(
        "/categories"
    );

}