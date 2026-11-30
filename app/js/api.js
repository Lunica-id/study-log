async function requestJson(url, options, errorMessage) {
    const response = await fetch(url, options);
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || result.message || errorMessage);
    }
    return result;
}

export async function fetchChildrenFolders(parentId) {
    const url = parentId === null 
        ? "/api/folders/root"
        : `/api/folders/${parentId}/children`
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch folders");
    }

    return await response.json();
}

export async function fetchFolder(id) {
    const response = await fetch(`/api/folders/${id}`);
    if (!response.ok) {
        throw new Error("Failed to fetch a folder");
    }
    return await response.json();
}

export async function fetchChildrenItems(folderId) {
    const response = await fetch(`/api/items/${folderId}/children`);
    if (!response.ok) {
        throw new Error("Failed to fetch items");
    }

    return await response.json();
}


export async function createFolder(folderData) {
    return await requestJson("/api/folders", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(folderData)
    }, "Failed to create folder");
}

export async function updateFolder(folderId, folderData) {
    return await requestJson(`/api/folders/${folderId}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(folderData)
    }, "Failed to update folder");
}

export async function deleteFolderById(folderId) {
    return await requestJson(`/api/folders/${folderId}`, {
        method: "DELETE"
    }, "Failed to delete folder");
}


export async function createItem(itemData) {
    return await requestJson("/api/items", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(itemData)
    }, "Failed to create item");
}

export async function updateItem(itemId, itemData) {
    return await requestJson(`/api/items/${itemId}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(itemData)
    }, "Failed to update item");
}

export async function deleteItemById(itemId) {
    return await requestJson(`/api/items/${itemId}`, {
        method: "DELETE"
    }, "Failed to delete item");
}