import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { randomUUID } from 'node:crypto';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		const req = context.switchToHttp().getRequest();
		const res = context.switchToHttp().getResponse();
		const start = Date.now();
		const requestId = req.headers['x-request-id'] || randomUUID();
		res.setHeader('x-request-id', requestId);
		return next.handle().pipe(
			tap(() => {
				const ms = Date.now() - start;
				// eslint-disable-next-line no-console
				console.log(`[req ${requestId}] ${req.method} ${req.url} -> ${res.statusCode} ${ms}ms`);
			}),
		);
	}
}

