export const getCookie = (name: string): string | undefined => {
    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.startsWith(name + "=")) {
            return cookie.substring(name.length + 1, cookie.length);
        }
    }
    return undefined;
}

export const formatRp = (value: any): string | number => {
    const isNegative = value < 0;
    const absoluteValue = Math.abs(Number(value));

    let number_string = absoluteValue.toString(),
        split = number_string.split("."),
        sisa = split[0].length % 3,
        rupiah = split[0].substr(0, sisa),
        ribuan = split[0].substr(sisa).match(/\d{1,3}/gi);

    if (ribuan) {
        var separator = sisa ? "." : "";
        rupiah += separator + ribuan.join(".");
    }
    rupiah = split[1] != undefined ? rupiah + "," + split[1] : rupiah;

    const formattedValue = `Rp ${rupiah}`;

    return isNegative ? `-${formattedValue}` : formattedValue;
};
