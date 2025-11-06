import {
    cloneDeep,
    forOwn,
    includes,
    isArray,
    isEmpty,
    isEqual,
    isNaN,
    isNull,
    isNumber,
    isObject,
    isString,
    isUndefined,
    keys,
    pull,
    toLower,
} from "lodash";

import { Div, Image, Text } from "@/customComponents";

const renderNotificationMessage = (notification) => {
    return (
        <Div
            direction="row"
            gap={8}
            shadow={"light"}
            padding={"5px 14px"}
            margin={"4px 0"}
            align={"center"}
            radius={10}
            background={"#efefef"}
        >
            <Div radius={10} background={"white"}>
                <Image source={require("@/assets/icon.png")} width={26} height={26} />
            </Div>
            {isString(notification) ? (
                <Text size={12}>{notification}</Text>
            ) : notification.message || notification.description ? (
                <Div>
                    {notification.message && (
                        <Text size={14} weight={500}>
                            {notification.message}
                        </Text>
                    )}
                    {notification.description && <Text size={12}>{notification.description}</Text>}
                </Div>
            ) : (
                notification
            )}
        </Div>
    );
};

export const notification = {
    info: (notification) =>
        // eslint-disable-next-line no-undef
        toast.show("", {
            renderToast: () => renderNotificationMessage(notification),
        }),
    success: (notification) =>
        // eslint-disable-next-line no-undef
        toast.show("", {
            renderToast: () => renderNotificationMessage(notification),
        }),
    error: (notification) =>
        // eslint-disable-next-line no-undef
        toast.show("", {
            renderToast: () => renderNotificationMessage(notification),
        }),
};

export const containsObject = (obj, list) => {
    for (let i = 0; i < list.length; i++) {
        if (list[i] === obj) return true;
    }
    return false;
};

export const insertIf = (condition, arrayOrObj) => {
    if (Array.isArray(arrayOrObj)) return condition ? arrayOrObj : [];
    if (isObject(arrayOrObj)) return condition ? arrayOrObj : {};
};

export const sortObjectKeys = (obj) => {
    const sortedKeys = Object.keys(obj).sort();
    const sortedObj = {};
    for (const key of sortedKeys) {
        sortedObj[key] = obj[key];
    }
    return sortedObj;
};

export const isStrictObject = (variable) => isObject(variable) && variable !== null && !variable.length;

export const lowerCase = (value) => {
    return isArray(value)
        ? value.map((item) => toLower(item))
        : isObject(value)
          ? keys(value).map((item) => toLower(item))
          : toLower(value);
};

export const nRandomHexString = (length) => {
    if (isNaN(length)) return "Invalid Number";
    let result = "";
    const characters = "ABCDEF0123456789abcdef";
    for (let i = 0; i < length; i++) result += characters.charAt(Math.floor(Math.random() * characters.length));
    return result;
};

export const nRandomNumber = (input) => {
    let randomNumber = "";
    input = Number(input);
    if (!isNumber(input)) return 0;
    for (let i = 0; i < input; i++) randomNumber += Math.floor(Math.random() * 10);
    return Number(randomNumber);
};

export const pruneEmpty = (obj) => {
    return (function prune(current) {
        forOwn(current, (value, key) => {
            if (
                isUndefined(value) ||
                isNull(value) ||
                isNaN(value) ||
                value === 0 ||
                (isString(value) && isEmpty(value)) ||
                (isObject(value) && isEmpty(prune(value)))
            ) {
                delete current[key];
            }
        });
        if (isArray(current)) pull(current, undefined);
        return current;
    })(cloneDeep(obj));
};

export const replaceAll = (string, toReplace, replacement) => {
    return string.replace(new RegExp(`${toReplace}`, "g"), replacement);
};

export const round = (value, precision) => {
    let multiplier = Math.pow(10, precision || 0);
    return Math.round(value * multiplier) / multiplier;
};

export const getDifference = (newSettings, originalSettings, ignoreList = []) => {
    // ignore_list takes a list of (str) keys to ignore
    // Returns an object with the keys/values that have changed from their initial state
    let _newSettings = cloneDeep(newSettings);
    let _originalSettings = cloneDeep(originalSettings);
    // Deleting ignored fields
    ignoreList.forEach((ignore_attribute) => {
        delete _newSettings[ignore_attribute];
        delete _originalSettings[ignore_attribute];
    });
    // calculating changed settings
    let changedSettings = {};
    Object.keys(_newSettings).forEach((setting) => {
        let newSetting = _newSettings[setting];
        let originalSetting = _originalSettings[setting];

        if (isStrictObject(newSetting)) {
            if (!isEqual(originalSetting, newSetting)) changedSettings[setting] = newSetting;
        } else if (isArray(newSetting)) {
            if (!isEqual(originalSetting, newSetting)) changedSettings[setting] = newSetting;
        } else if (originalSetting !== newSetting) {
            changedSettings[setting] = newSetting;
        }
    });
    return { changed: Object.keys(changedSettings).length > 0, changedSettings };
};

export const toTitleCase = (str) =>
    str.replace(/\w\S*/g, (txt) => {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });

export const getExpiryDate = (validity_days = 30) => {
    validity_days = Number(validity_days);
    const daysInMiliseconds = validity_days * 1000 * 60 * 60 * 24;
    return new Date(new Date().getTime() + daysInMiliseconds);
};

export const formatDate = (date, format = "DD-MM-YYYY") => {
    date = new Date(date);
    const day = date.getDate().toString().padStart(2, "0");
    const shortDay = date.getDate();
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    const shortYear = year.toString().slice(-2);

    const shortMonthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const longMonthNames = [
        "January",
        "Feburary",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];

    const shortMonthName = shortMonthNames[date.getMonth()];
    const longMonthName = longMonthNames[date.getMonth()];

    return format
        .replace("DD", day)
        .replace("dd", shortDay)
        .replace("MM", month)
        .replace("MMM", longMonthName)
        .replace("mm", shortMonthName)
        .replace("YYYY", year)
        .replace("YY", shortYear);
};

export const ObjectId = (m = Math, d = Date, h = 16, s = (s) => m.floor(s).toString(h)) =>
    s(d.now() / 1000) + " ".repeat(h).replace(/./g, () => s(m.random() * h));

export const isComponent = (component) => component?.$$typeof === Symbol?.for("react.element");

export const htmlTagsRegex = /<[^>]+>|\s+/g;

export const processHtmlString = (string, extractBodyContent = false) => {
    if (extractBodyContent) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(string, "text/html");
        return doc?.body?.textContent?.replace(htmlTagsRegex, " ");
    } else {
        return string.replace(htmlTagsRegex, "");
    }
};

export const isAuthorized = (userRoles = [], rolesToCheck) => userRoles.some((role) => isIncluded(role, rolesToCheck));

export const getQueryParams = () => {
    const searchParams = new URLSearchParams(window.location.search);
    const queryParams = {};
    for (let param of searchParams.entries()) {
        const [key, value] = param;
        queryParams[key] = value;
    }
    return queryParams;
};

export const compare = (valueA, valueB, strict = false) =>
    strict
        ? valueA?.toString() === valueB?.toString()
        : valueA?.toString()?.toLowerCase() === valueB?.toString()?.toLowerCase();

export const isIncluded = (searchString, searchWithIn, strict = false) =>
    typeof searchWithIn === "string"
        ? searchWithIn.includes(searchString)
        : includes(searchWithIn, searchString, (item, search) => compare(item, search, strict));

export const isFileSizeExceeded = (file, maxFileSizeMb = 5, showError) => {
    const fileSizeMb = file.size / 1000000;
    if (fileSizeMb > maxFileSizeMb) {
        // eslint-disable-next-line no-undef
        if (showError) toast.show(`Max File Size Exceeded : ${maxFileSizeMb} MB`);
        return true;
    }
    return false;
};

export const getFirstLetters = (name, substring = 2) => {
    let firstLetterName = "";
    name = typeof name === "string" ? name : "";
    name.split(" ").forEach((word) => {
        const firstLetter = word.trim().charAt(0).toUpperCase();
        if (firstLetter.match(/[A-Z]/)) firstLetterName += firstLetter;
    });
    return substring > 0 ? firstLetterName.substring(0, substring) : firstLetterName;
};

export const getRandomHexColor = () => {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    const r = parseInt(randomColor.substring(0, 2), 16);
    const g = parseInt(randomColor.substring(2, 4), 16);
    const b = parseInt(randomColor.substring(4, 6), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    const textColor = brightness > 175 ? "#000000" : "#ffffff";
    return {
        backgroundColor: `#${randomColor}`,
        color: textColor,
    };
};

export const getUniqueValues = (arr, key = "name") => {
    const sortedArr = arr.sort((a, b) => b?.[key].localeCompare(a?.[key]));
    const uniqueObj = {};
    for (const item of sortedArr) if (!uniqueObj[item?.[key]]) uniqueObj[item?.[key]] = item;
    const uniqueArr = Object.values(uniqueObj);
    return uniqueArr;
};

export const timeAgo = (timestamp, returnObject) => {
    const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000);
    if (seconds <= 30) return "Just now";
    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60,
        second: 1,
    };

    let count;
    for (const unit in intervals) {
        count = Math.floor(seconds / intervals[unit]);
        if (count > 0) {
            if (unit === "week" && count >= 4) {
                const months = Math.floor(count / 4);
                return returnObject
                    ? { count: months, unit }
                    : months === 1
                      ? `${months} month ago`
                      : `${months} months ago`;
            }
            return returnObject ? { count, unit } : count === 1 ? `${count} ${unit} ago` : `${count} ${unit}s ago`;
        }
    }
};
