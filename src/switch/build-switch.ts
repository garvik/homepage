import { Group } from "three";

import type { PartName } from "./pose";
import { bottom } from "./shapes/bottom";
import { contacts } from "./shapes/contacts";
import { jacket } from "./shapes/jacket";
import { spring } from "./shapes/spring";
import { stem } from "./shapes/stem";
import { top } from "./shapes/top";
import type { Styles } from "./styles";

export function buildSwitch(styles: Styles) {
    const parts: Record<PartName, Group> = {
        top: top(styles),
        stem: stem(styles),
        jacket: jacket(styles),
        spring: spring(styles),
        contacts: contacts(styles),
    };
    const model = new Group().add(bottom(styles), parts.contacts, parts.spring, parts.jacket, parts.stem, parts.top);

    return { model, parts };
}
