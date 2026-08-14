export const calculateTimeDifference = (lastModified: string) => {
    const lastModifiedTime = new Date(lastModified);
    const currentTime = new Date();
    const differenceInTime = currentTime.getTime() - lastModifiedTime.getTime();

    const differenceInMinutes = Math.floor(differenceInTime / (1000 * 60));
    if (differenceInMinutes < 60)
        return `Updated ${differenceInMinutes} minute${differenceInMinutes === 1 ? "" : "s"} ago`;

    const differenceInHours = Math.floor(differenceInMinutes / 60);
    if(differenceInHours < 24)
        return `Updated ${differenceInHours} hour${differenceInHours === 1 ? "" : "s"} ago`;

    const differenceInDays = Math.floor(differenceInHours / 24);
        return `Updated ${differenceInDays} day${differenceInDays === 1 ? "" : "s"} ago`; 


}