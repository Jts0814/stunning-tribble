import { requestClient } from '#/api/request';

export function getDianzList(id: number) {
  return requestClient.get('/xhs/note/get', {
    params: { id }
  });
}
