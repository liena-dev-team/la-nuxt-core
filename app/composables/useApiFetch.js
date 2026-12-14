
export const useApiFetch = async (url, opts) => {
	const headers = useRequestHeaders(['cookie'])

	try {
		const data = await $fetch("/api" + url, {
			// credentials: 'include',
			headers,
			...opts,
		}).catch((error) => {
			if (error.statusCode == 401 || error.message.includes('Unauthorized')) {
				return {
					result: false,
					errors: [{
						code: 401,
						msg: "Unauthorized"
					}]
				}
			}

			// API errors with the usual body (e.g. 403 permission_denied): return it so callers can show messages
			if (error.data && typeof error.data === "object" && "result" in error.data) {
				return error.data;
			}

			console.log("Fetch Catch Error:");
			console.log(error);
		});

		return data;
	} catch (e) {
		console.log("Fetch Error:");
		console.log(e);
	}
	
	return null;
	
};
