/*
 * Makes the browser download a JSON file with the given name and text.
 * The function makes a temporary link to the text and clicks it.
 */
export const downloadJsonFile = (fileName: string, text: string): void => {
  const address = URL.createObjectURL(
    new Blob([text], { type: "application/json" }),
  );
  const link = document.createElement("a");

  link.href = address;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(address);
};
