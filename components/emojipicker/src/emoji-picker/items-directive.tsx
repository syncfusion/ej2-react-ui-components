import { ComplexBase } from '@syncfusion/ej2-react-base';
import { EmojiPickerItemModel } from '@syncfusion/ej2-emoji-picker';


/**
 * Represents the React EmojiPicker Component
 * ```tsx
 * <EmojiPickerComponent>
 *   <ItemsDirective>
 *     <ItemDirective>
 *     </ItemDirective>
 *   </ItemsDirective>
 * </EmojiPickerComponent>
 * ```
 */
export class ItemDirective extends ComplexBase<EmojiPickerItemModel & { children?: React.ReactNode }, EmojiPickerItemModel> {
    public static moduleName: string = 'item';
}

export class ItemsDirective extends ComplexBase<{}, {}> {
    public static propertyName: string = 'items';
    public static moduleName: string = 'items';
}
