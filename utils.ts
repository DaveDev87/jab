export function filterByExtensions(
	files: string[],
	extensions: string | string[],
): string[] {
	// Normalizar extensiones a un Set en minúsculas y sin punto
	const extSet = new Set<string>(
		(Array.isArray(extensions) ? extensions : [extensions])
			.map((ext) => ext.toLowerCase().replace(/^\./, "").trim())
			.filter((ext) => ext.length > 0),
	);

	if (extSet.size === 0) return [];

	return files.filter((file) => {
		if (typeof file !== "string" || file.length === 0) return false;

		// Dividir por punto y tomar la última parte
		const parts = file.split(".");
		if (parts.length < 2) return false;

		const lastPart = parts[parts.length - 1];
		const ext = lastPart?.toLowerCase();

		// Validaciones estrictas:
		// - No aceptar archivos que terminen en punto: "archivo."
		// - No aceptar extensiones vacías
		// - No aceptar archivos ocultos como ".gitignore" (a menos que la extensión sea explícitamente "gitignore")
		if (ext === "" || lastPart !== ext) return false;

		// Opcional: excluir archivos ocultos (empiezan con . y solo tienen una parte antes)
		const isHidden = file.startsWith(".") && parts.length === 2;
		if (isHidden && !extSet.has(parts[0].slice(1).toLowerCase())) {
			return false;
		}

		return extSet.has(ext);
	});
}