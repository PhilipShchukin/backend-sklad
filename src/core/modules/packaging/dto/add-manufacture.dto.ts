export class AddManufactureDto {
    group: string;
    labels: string[];
    params: Record<string, string | number | boolean | Date>;
}

export class ManufactureReportResponseDto {
    report_id: number;
    report_uid: string;
}