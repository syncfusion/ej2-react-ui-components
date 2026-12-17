import { ComplexBase } from '@syncfusion/ej2-react-base';
import { ShapeModel } from '@syncfusion/ej2-spreadsheet';


/**
 * `ShapeDirective` represent a shape of the React Spreadsheet.
 * It must be contained in a `SheetDirective`.
 * ```ts
 * <SpreadsheetComponent>
 *   <SheetsDirective>
 *    <SheetDirective>
 *    <ShapesDirective>
 *    <ShapeDirective></ShapeDirective>
 *    </ShapesDirective>
 *    </SheetDirective>
 *   </SheetsDirective>
 * </SpreadsheetComponent>
 * ```
 */
export class ShapeDirective extends ComplexBase<ShapeModel & { children?: React.ReactNode }, ShapeModel> {
    public static moduleName: string = 'shape';
}

export class ShapesDirective extends ComplexBase<{}, {}> {
    public static propertyName: string = 'shapes';
    public static moduleName: string = 'shapes';
}
