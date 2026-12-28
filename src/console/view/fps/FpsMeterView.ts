import { StringTools, NumberTools } from "@flashist/fcore";
import { FApp, FContainer, FLabel, Graphics } from "@flashist/flibs";
import { FC } from "../../FC";

export class FpsMeterView extends FContainer {
    private ownerTicker?: FApp["ticker"];

    protected field: FLabel;
    protected border: Graphics;

    protected stepFps: number = 0;
    //
    protected fpsValues: number[] = [];
    protected cumulativeFpsValue: number = 0;

    protected construction(...args): void {
        super.construction(args);

        this.border = new Graphics();
        this.addChild(this.border);
        //
        this.border.rect(
            0,
            0,
            FC.config.fpsSettings.borderWidth,
            FC.config.fpsSettings.borderHeight
        );
        this.border.fill({ color: 0x000000, alpha: 0.5 });

        this.border.alpha = 0;

        this.field = new FLabel({
            nativeTextStyle: {
                fill: FC.config.fpsSettings.labelColor,
                fontSize: FC.config.fpsSettings.labelSize
            }
        });
        this.addChild(this.field);
        this.field.text = StringTools.substituteList(FC.config.localization.fpsText, "00");
        //
        this.field.x = FC.config.fpsSettings.fieldToBorderPadding;
        this.field.y = FC.config.fpsSettings.fieldToBorderPadding;
        this.field.width = this.border.width - FC.config.fpsSettings.fieldToBorderPadding * 2;
        this.field.height = this.border.height - FC.config.fpsSettings.fieldToBorderPadding * 2;
    }

    protected onAddedToStage(): void {
        super.onAddedToStage();

        this.ownerTicker = FApp.instance.ticker;
        this.ownerTicker.add(this.checkFps, this);
    }

    protected onRemovedFromStage(): void {
        this.ownerTicker?.remove(this.checkFps, this);
        this.ownerTicker = undefined;
        super.onRemovedFromStage();
    }

    protected checkFps(): void {
        const fps = this.ownerTicker.FPS;
        if (!Number.isFinite(fps) || fps <= 0) {
            return;
        }
        this.stepFps = NumberTools.roundTo(fps, 0.1);

        if (this.fpsValues.length >= FC.config.fpsSettings.cumulativeFpsCount) {
            let lastFps: number = this.fpsValues.shift();
            this.cumulativeFpsValue -= lastFps;
        }
        this.fpsValues.push(this.stepFps);
        this.cumulativeFpsValue += this.stepFps;
        if (!this.cumulativeFpsValue || this.cumulativeFpsValue < 0) {
            this.cumulativeFpsValue = 0;
        }

        if (this.visible) {
            this.field.text = StringTools.substituteList(
                FC.config.localization.fpsText,
                Math.floor(this.cumulativeFpsValue / this.fpsValues.length)
            );
        }
    }
}
