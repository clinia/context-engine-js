// This file is auto-generated. Do not edit manually.
// Generated from the Context Engine OpenAPI spec.

import type { HttpClient } from "../http-client";
import { toFormData, type FormDataBody } from "../form-data";
import type { operations } from "../generated/context-engine";
import type { IngestFhirBody, IngestSessionsBody } from "../generated/types";

export class IngestResource {
  readonly #http: HttpClient;

  constructor(http: HttpClient) {
    this.#http = http;
  }

  listIngestions(
    patientId: string,
    params?: {
      query?: {
        page?: number;
        perPage?: number;
        sort?: "receivedAt";
        order?: "asc" | "desc";
        status?: ("pending" | "processing" | "succeeded" | "partial" | "failed")[];
      };
    },
  ) {
    return this.#http.GET("/v1/patients/{patientId}/ingestions", {
      params: {
        path: { patientId },
        ...(params?.query !== undefined ? { query: params.query } : {}),
      },
    });
  }

  getIngestion(patientId: string, ingestionId: string) {
    return this.#http.GET("/v1/patients/{patientId}/ingestions/{ingestionId}", {
      params: { path: { patientId, ingestionId } },
    });
  }

  /**
   * Technical preview.
   *
   * @experimental
   */
  deleteFhirR4(patientId: string, resourceType: string, id: string) {
    return this.#http.DELETE("/v1/patients/{patientId}/ingestions/fhir/r4/{resourceType}/{id}", {
      params: { path: { patientId, resourceType, id } },
    });
  }

  /**
   * Technical preview.
   *
   * @experimental
   */
  deleteFhirR5(patientId: string, resourceType: string, id: string) {
    return this.#http.DELETE("/v1/patients/{patientId}/ingestions/fhir/r5/{resourceType}/{id}", {
      params: { path: { patientId, resourceType, id } },
    });
  }

  /**
   * Technical preview.
   *
   * @experimental
   */
  deleteCdaR2Set(patientId: string, setId: string) {
    return this.#http.DELETE("/v1/patients/{patientId}/ingestions/cda/r2/sets/{setId}", {
      params: { path: { patientId, setId } },
    });
  }

  /**
   * Technical preview.
   *
   * @experimental
   */
  deleteCdaR2(patientId: string, documentId: string) {
    return this.#http.DELETE(
      "/v1/patients/{patientId}/ingestions/cda/r2/clinical-documents/{documentId}",
      { params: { path: { patientId, documentId } } },
    );
  }

  /**
   * Technical preview.
   *
   * @experimental
   */
  deleteFile(patientId: string, fileId: string) {
    return this.#http.DELETE("/v1/patients/{patientId}/ingestions/files/{fileId}", {
      params: { path: { patientId, fileId } },
    });
  }

  ingestFhirR4(patientId: string, body: IngestFhirBody) {
    return this.#http.POST("/v1/patients/{patientId}/ingestions/fhir/r4", {
      params: { path: { patientId } },
      body,
    });
  }

  ingestFhirR5(patientId: string, body: IngestFhirBody) {
    return this.#http.POST("/v1/patients/{patientId}/ingestions/fhir/r5", {
      params: { path: { patientId } },
      body,
    });
  }

  ingestCdaR2(
    patientId: string,
    body: NonNullable<operations["ingest-cda-r2"]["requestBody"]>["content"]["application/cda+xml"],
  ) {
    return this.#http.POST("/v1/patients/{patientId}/ingestions/cda/r2", {
      params: { path: { patientId } },
      body,
      bodySerializer: (b: unknown) => (typeof b === "string" ? b : JSON.stringify(b)),
      headers: { "Content-Type": "application/cda+xml" },
    });
  }

  ingestCdaR2Multipart(
    patientId: string,
    body: FormDataBody<
      NonNullable<operations["ingest-cda-r2"]["requestBody"]>["content"]["multipart/form-data"]
    >,
  ) {
    return this.#http.POST("/v1/patients/{patientId}/ingestions/cda/r2", {
      params: { path: { patientId } },
      body: body as NonNullable<
        operations["ingest-cda-r2"]["requestBody"]
      >["content"]["multipart/form-data"],
      bodySerializer: (b: unknown) => toFormData(b),
    });
  }

  /**
   * Technical preview.
   *
   * @experimental
   */
  ingestSessions(patientId: string, body: IngestSessionsBody) {
    return this.#http.POST("/v1/patients/{patientId}/ingestions/sessions", {
      params: { path: { patientId } },
      body,
    });
  }

  /**
   * Technical preview.
   *
   * @experimental
   */
  ingestFiles(
    patientId: string,
    body: FormDataBody<
      NonNullable<operations["ingest-files"]["requestBody"]>["content"]["multipart/form-data"]
    >,
  ) {
    return this.#http.POST("/v1/patients/{patientId}/ingestions/files", {
      params: { path: { patientId } },
      body: body as NonNullable<
        operations["ingest-files"]["requestBody"]
      >["content"]["multipart/form-data"],
      bodySerializer: (b: unknown) => toFormData(b),
    });
  }
}
