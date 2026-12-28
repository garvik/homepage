import { Group } from "three";

import type { PartName } from "./pose";
import { buildBottom } from "./shapes/bottom";
import { buildContacts } from "./shapes/contacts";
import { buildJacket } from "./shapes/jacket";
import { buildSpring } from "./shapes/spring";
import { buildStem } from "./shapes/stem";
import { buildTop } from "./shapes/top";
import type { Styles } from "./styles";

export function buildSwitch(styles: Styles) {
    const parts: Record<PartName, Group> = {
        top: buildTop(styles),
        stem: buildStem(styles),
        jacket: buildJacket(styles),
        spring: buildSpring(styles),
        contacts: buildContacts(styles),
    };
    const model = new Group().add(
        buildBottom(styles),
        parts.contacts,
        parts.spring,
        parts.jacket,
        parts.stem,
        parts.top,
    );

    return { model, parts };
}
