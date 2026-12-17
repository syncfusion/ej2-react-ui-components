import { ComplexBase } from '@syncfusion/ej2-react-base';
import { AxisBreakSettingsModel } from '@syncfusion/ej2-charts';


/**
 * `BreakDirective` directive represent a break of the react chart. 
 * It must be contained in a Chart component(`ChartComponent`). 
 * ```
 * <ChartComponent>
 * <AxesDirective>
 * <AxisDirective>
 * <BreaksDirective>
 * <BreakDirective></BreakDirective>
 * </BreaksDirective>
 * </AxisDirective>
 * </AxesDirective>
 * </ChartComponent>
 * ```
 */
export class BreakDirective extends ComplexBase<AxisBreakSettingsModel & { children?: React.ReactNode }, AxisBreakSettingsModel> {
    public static moduleName: string = 'break';
}

export class BreaksDirective extends ComplexBase<{}, {}> {
    public static propertyName: string = 'breaks';
    public static moduleName: string = 'breaks';
}
